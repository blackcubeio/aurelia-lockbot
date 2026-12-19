# @blackcube/aurelia-lockbot

Aurelia 2 side of Lockbot, the proof of work captcha of `blackcube/lockbot`: the `lockbot-security` attribute,
set on a `<form>`, fills a field with the solution of a challenge and keeps the submit button disabled until it
is ready.

The attribute holds behavior only: it shows nothing, the markup and the styles are the application's. The work
itself (fetching the challenge, solving it on several workers) is done by `@blackcube/lockbot`, installed with
this package.

## Installation

```bash
npm install @blackcube/aurelia-lockbot
```

Peer dependency: `aurelia` `^2.0.0-rc.2`.

## Configuration

```typescript
import Aurelia from 'aurelia';
import { LockbotConfiguration } from '@blackcube/aurelia-lockbot';

const au = new Aurelia();
au.register(LockbotConfiguration);
au.enhance({ host: document.body, component: {} });
```

With other values than the defaults:

```typescript
au.register(LockbotConfiguration.customize((options) => {
    options.challengeUrl = '/lockbot/challenge';
    options.maxSecretNumber = 1000000;
    options.validity = 120;
}));
```

| Option | Default | Role |
|---|---|---|
| `challengeUrl` | `/lockbot/challenge` | where a challenge is asked (`LockbotChallengeHandler` of `blackcube/lockbot`); a form can name its own |
| `maxSecretNumber` | `1000000` | highest number tried to solve a challenge: the `maxSecretNumber` of the server |
| `validity` | `120` | seconds the server accepts the solution of a challenge it issued |
| `validityOffset` | `10` | seconds before the end of the validity at which the solution is replaced by the one of a new challenge |
| `workers` | one per logical processor | workers sharing the search |

## `lockbot-security`

```html
<form lockbot-security action="/contact" method="post">
    <input type="hidden" name="captcha" data-lockbot="solution">
    <input type="email" name="email">
    <button type="submit" data-lockbot="submit">Send</button>
</form>
```

A form that asks its challenge somewhere else names the URL in the attribute:

```html
<form lockbot-security="/other/challenge" action="/contact" method="post">
    …
</form>
```

| Element | Role |
|---|---|
| `[data-lockbot=solution]` | the field that receives the solution, on one line: `<salt>:<hash>:<solution>:<algorithm>`; the form posts it under the name the application gave it |
| `[data-lockbot=submit]` | the buttons of the form disabled as long as no solution is ready |
| attribute value | URL the challenge is asked to; without value, `challengeUrl` of the configuration |

Behavior:

- On attach, the buttons are disabled, a challenge is asked and solved, the solution is written in the field and
  the buttons are enabled. The page does not wait for it.
- A solution is used once. It is replaced by the one of a new challenge every `validity - validityOffset` seconds,
  and after each `submit` of the form, once the browser has read the form data — a form sent by ajax that stays on
  the page has a new solution for its next submit.
- While a solution is replaced, the field is empty and the buttons are disabled.
- When the challenge cannot be asked or solved, an error is logged (`ILogger`, scope `lockbot-security`), the
  buttons stay disabled and the next try is the next replacement.
- Without `[data-lockbot=solution]` in the form, an error is logged and nothing else happens: the form is not
  protected.
- Each form has its own search: two protected forms on a page run their workers at the same time.

## Server side

The field is read back by `unserializeSolution()` of `blackcube/lockbot`, then verified:

```php
$isVerified = false;
$solution = $captcha->unserializeSolution($form->getCaptcha());
if ($solution !== null) {
    $captcha->setAlgorithm($solution['algorithm']);
    $isVerified = $captcha->verifySolution($solution['salt'], $solution['hash'], $solution['solution']);
}
```

`validity` must not exceed the time the server accepts a solution. The attribute does not ask the server to verify
the solution before the form is sent: a server that accepts a solution once would then refuse it with the form.

## Content Security Policy

The workers are created from a blob: a policy that restricts workers has to allow `worker-src blob:`.

## `ILockbotService`

The service of `@blackcube/lockbot`, built with the `workers` of the configuration, for a component that needs
more than the attribute. Each resolution gives a new one, as a service runs one search at a time:

```typescript
import { resolve } from 'aurelia';
import { ILockbotService } from '@blackcube/aurelia-lockbot';

export class MyComponent {
    public constructor(
        private readonly lockbotService: ILockbotService = resolve(ILockbotService),
    ) {
    }
}
```

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
