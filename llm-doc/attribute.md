# aurelia-lockbot — Attribute

`LockbotSecurityCustomAttribute` (`src/attributes/lockbot-security.ts:15`), registered by `LockbotConfiguration` under the name `lockbot-security` (`:14`).

## Markup

```html
<form lockbot-security action="/contact" method="post">
    <input type="hidden" name="captcha" data-lockbot="solution">
    <button type="submit" data-lockbot="submit">Send</button>
</form>
<form lockbot-security="/other/challenge" action="/contact" method="post">…</form>
```

| Element | Read at | Role |
|---|---|---|
| attribute value | `challengeUrl` bindable, default property (`:14-16`) | URL of the challenge; `''` → the `challengeUrl` of the configuration (`:97-103`) |
| `[data-lockbot=solution]` | `querySelector`, first match (`:38`) | receives the line `<salt>:<hash>:<solution>:<algorithm>` (`stringifySolution()` of `@blackcube/lockbot`, `:107`) |
| `[data-lockbot=submit]` | `querySelectorAll`, all matches (`:37`) | `disabled = true` while no solution is ready (`:115-122`), `false` once it is (`:105-113`) |

The values are `LockbotTarget.Solution` and `LockbotTarget.Submit` (`src/enums/lockbot.ts:2-5`). Elements added to the form after `attached` are not seen.

## Lifecycle

| Hook / handler | Lines | Does |
|---|---|---|
| constructor | `:23-30` | `resolve()` of `ILogger` (scope `lockbot-security`), `INode` (the form), `ILockbotConfiguration`, `ILockbotService` (a new one), `IPlatform` |
| `attached()` | `:35-45` | finds the elements; with a solution field: listens to `submit` and starts a renewal; without: logs `No [data-lockbot=solution] field in the form: it is not protected` |
| `detaching()` | `:47-53` | removes the listener, invalidates the renewal in progress, clears the timer, `lockbotService.stop()` |
| `onSubmit` | `:59-62` | plans a renewal with `setTimeout(…, 0)`: the browser has read the form data by then |
| `renewSolution` | `:67-95` | see below |

## Renewal

`renewSolution` (`:67-95`), in this order:

1. increments `renewalsCount` and keeps its value as the id of this renewal (`:68-69`);
2. plans the next renewal in `max(1, validity - validityOffset)` seconds (`:70-72`), so a failure is retried then;
3. stops the search in progress and empties the field, buttons disabled (`:73-74`);
4. `getChallenge(url)` then `solveChallenge(challenge, maxSecretNumber)` (`:75-79`);
5. if no newer renewal started (`:78`, `:84`): `null` → error `no number up to maxSecretNumber solves the challenge` (`:86`), else the solution is written and the buttons enabled (`:88`);
6. any rejection is logged: `No solution, tried again in <n> s: <message>` (`:91-94`).

## Checked in a browser (2026-12-20)

Chrome, Vite page loading `dist/index.es.js`, the handlers of `blackcube/lockbot` 1.0.0 behind `php -S` (`Captcha(0, 2000)`): both protected forms filled and their buttons enabled; the form with `lockbot-security="/other/challenge"` asked that URL; the form without solution field logged the error and kept its button enabled; a submit sent the solution (accepted by `verifySolution()`, a tampered number refused) and a new solution was written; a challenge URL answering 404 left the field empty, the button disabled, and logged `No solution, tried again in 110 s: Lockbot challenge refused: HTTP 404`.
