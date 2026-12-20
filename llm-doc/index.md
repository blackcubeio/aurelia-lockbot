# @blackcube/aurelia-lockbot — LLM index

**Role:** browser side of Blackcube Lockbot for Aurelia 2, a proof of work captcha. One custom attribute, `lockbot-security`, set on a `<form>`: it asks a challenge, has `@blackcube/lockbot` solve it on several workers, writes the solution in `[data-lockbot=solution]` and keeps `[data-lockbot=submit]` disabled until then. No markup of its own. The application side is `blackcube/lockbot` (Yii3 handlers) or `@blackcube/nestjs-lockbot` (NestJS module).

## Package card

| | |
|---|---|
| Package | `@blackcube/aurelia-lockbot` (`package.json:2`) |
| Entry point | the package root only (`src/index.ts:7-17`, `:37`): `LockbotConfiguration`, `LockbotSecurityCustomAttribute`, `ILockbotConfiguration`, `ILockbotService`, `LockbotTarget`, type `ILockbotConfig` |
| Attribute | `lockbot-security`, default property `challengeUrl` (`src/attributes/lockbot-security.ts:14-16`) |
| Defaults | `challengeUrl` `/lockbot/challenge`, `maxSecretNumber` 1000000, `validity` 120 s, `validityOffset` 10 s, `workers` undefined (`src/configure.ts:24-29`, `src/enums/lockbot.ts:7-11`) |
| Builds | one ES module `dist/index.es.js`, declarations `dist/types/` (`vite.config.mts`, `package.json` `build`); `aurelia`, `@aurelia/*` and `@blackcube/lockbot` stay external |
| Requires | peer `aurelia` ^2.0.0-rc.2; dependency `@blackcube/lockbot` ^1.0.0 |
| Application side | `blackcube/lockbot` (Packagist, GitHub `blackcubeio/lockbot`), `@blackcube/nestjs-lockbot` (npm, GitHub `blackcubeio/nestjs-lockbot`) |
| Service used | `@blackcube/lockbot` (npm, GitHub `blackcubeio/nodejs-lockbot`) |
| License | BSD-3-Clause |

## Rules

- The attribute draws nothing and adds no element: it reads `[data-lockbot=solution]` and `[data-lockbot=submit]` inside the form once, on `attached` (`src/attributes/lockbot-security.ts:37-38`).
- A solution is used once: it is replaced after each `submit` (`:59-62`) and every `max(1, validity - validityOffset)` seconds (`:70-72`).
- The attribute never asks for a verdict: the application reads the field back with `unserializeSolution()` and verifies it.
- Errors are logged (`ILogger`, scope `lockbot-security`), never thrown (`:91-94`); the buttons stay disabled until a solution is ready.
- Without `[data-lockbot=solution]`, the attribute logs an error and does nothing else: no listener, no search, the buttons untouched (`:39-44`).
- Each attribute resolves its own `ILockbotService` (`src/services/lockbot-service.ts:11-18`): two forms search at the same time.
- The application must be built with a target that keeps `async` functions (ES2017 or later): the workers of `@blackcube/lockbot` run the text of the search function.

## Parts

| File | Content | Read when |
|---|---|---|
| `attribute.md` | `LockbotSecurityCustomAttribute`: markup, lifecycle, renewal, errors, the line written in the field. | before protecting a form |
| `configuration.md` | `LockbotConfiguration`, `customize()`, `ILockbotConfiguration`, the options, `ILockbotService`. | before registering or reading the options |
| `integration.md` | Installation, registration, the application side (Yii3, NestJS), build target, CSP, how it was checked. | before plugging the package in |
| `extension.md` | What can be changed and how, what cannot. | before changing or extending the package |
