# Documentation — @blackcube/aurelia-lockbot

Lockbot is a proof of work captcha. The server picks a secret number, sends its HMAC and the key of that HMAC; the
browser tries the numbers one after the other until its own HMAC is the same, and posts the number it stopped on. No
image, no third party: the price of a form is a few seconds of computation, paid by the browser.

This package is the browser side for Aurelia 2: one attribute on the form, no markup of its own. The search is done by
`@blackcube/lockbot`, a dependency of this package.

## What this package gives you

```
  the application: Yii3 with blackcube/lockbot,           browser: <form lockbot-security>
  or NestJS with @blackcube/nestjs-lockbot
  GET  challenge  → {algorithm, salt, hash}             ←    on attach, after each submit, before the validity ends
                                                             solved on several workers (@blackcube/lockbot)
  form field      <salt>:<hash>:<solution>:<algorithm>  ←    written in [data-lockbot=solution],
                                                             [data-lockbot=submit] enabled
```

## Contents

| File | Topic |
|---|---|
| [installation.md](installation.md) | Install, register, the options, the build target, the Content Security Policy |
| [attribute.md](attribute.md) | The markup, the behavior, verifying the field in the application |
| [service.md](service.md) | `ILockbotService`: the service of `@blackcube/lockbot` from the container |

## When to use what

| You want to… | Use |
|---|---|
| Protect a form | `lockbot-security` on the `<form>`, a hidden `[data-lockbot=solution]`, `[data-lockbot=submit]` on the buttons |
| A form that asks its challenge elsewhere | `lockbot-security="/other/challenge"` |
| A server that accepts a solution for a shorter or longer time | the `validity` option |
| Less CPU taken from the page | the `workers` option |
| Something else than a form | `ILockbotService` in a component |

## Conventions

- **Behavior only.** The attribute draws nothing: the field, the buttons, a message while it works are the
  application's.
- **A solution is used once.** It is replaced after each submit and before the end of its validity.
- **The application verifies.** The field is read back on the application side (`unserializeSolution()` of
  `blackcube/lockbot` or `@blackcube/nestjs-lockbot`); the attribute never asks for a verdict.
- **Errors are logged, never thrown.** `ILogger`, scope `lockbot-security`; the buttons stay disabled.
