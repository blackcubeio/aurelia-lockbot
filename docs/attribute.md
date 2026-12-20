# The attribute

`lockbot-security` is set on a `<form>`. It finds two things inside it, by their `data-lockbot` value, and draws
nothing.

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
| `[data-lockbot=submit]` | the buttons disabled as long as no solution is ready; any number of them |
| attribute value | the URL the challenge is asked to; without value, `challengeUrl` of the configuration |

The values `solution` and `submit` are `LockbotTarget.Solution` and `LockbotTarget.Submit`.

## Behavior

- On attach, the buttons are disabled, a challenge is asked and solved, the solution is written in the field and the
  buttons are enabled. The page does not wait for it.
- A solution is used once. It is replaced by the one of a new challenge every `validity - validityOffset` seconds (at
  least one second), and after each `submit` of the form, once the browser has read the form data: a form sent by
  ajax that stays on the page has a new solution for its next submit.
- While a solution is replaced, the field is empty and the buttons are disabled.
- When the challenge cannot be asked or solved, an error is logged (`ILogger`, scope `lockbot-security`), the buttons
  stay disabled and the next try is the next replacement.
- Without `[data-lockbot=solution]` in the form, an error is logged and nothing else happens: the form is not
  protected, its buttons are left as they are.
- When the form is detached, the search in progress is stopped and nothing is planned any more.
- Each form has its own search: two protected forms on a page run their workers at the same time.

## Verifying the field in the application

The field is read back with `unserializeSolution()`, then verified with the algorithm it names.

Yii3, with `blackcube/lockbot`:

```php
$isVerified = false;
$solution = $captcha->unserializeSolution($form->getCaptcha());
if ($solution !== null) {
    $captcha->setAlgorithm($solution['algorithm']);
    $isVerified = $captcha->verifySolution($solution['salt'], $solution['hash'], $solution['solution']);
}
```

NestJS, with `@blackcube/nestjs-lockbot`:

```typescript
const solution = this.captcha.unserializeSolution(contact.captcha);
let isVerified = false;

if (solution !== null) {
    isVerified = await this.captcha.verifySolution(solution.salt, solution.hash, solution.solution, solution.algorithm);
}
```

The attribute never asks the application for a verdict before the form is sent: an application that accepts a
solution once would then refuse it with the form.
