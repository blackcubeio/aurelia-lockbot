# aurelia-lockbot — Integration

## Split

- Package: the attribute, its configuration, the service from the container. No markup, no style, no route.
- `@blackcube/lockbot` (dependency): fetching the challenge, the search on workers, the form line.
- Application: the form and its markup, the challenge route and the verification, both with `blackcube/lockbot` (Yii3) or `@blackcube/nestjs-lockbot` (NestJS).

## Installation

```bash
npm install @blackcube/aurelia-lockbot
```

The package ships `dist/`, `docs/`, `llm-doc/` and `CHANGELOG.md` (`package.json` `files`); `prepublishOnly` builds `dist/`.

## Registration

```typescript
const au = new Aurelia();
au.register(LockbotConfiguration);
au.enhance({ host: document.body, component: {} });
```

Checked with `enhance` on server-rendered forms.

## Application side

| Browser | Yii3 (`blackcube/lockbot`) | NestJS (`@blackcube/nestjs-lockbot`) |
|---|---|---|
| `GET challengeUrl` | route to `LockbotChallengeHandler` | a `GET` route answering `captcha.generateChallenge()` |
| field `[data-lockbot=solution]`, posted under the name the application gave it | `unserializeSolution()`, `setAlgorithm($solution['algorithm'])`, `verifySolution()` | `unserializeSolution()`, `verifySolution(salt, hash, solution, algorithm)` |
| `maxSecretNumber` | param `maxSecretNumber` | option `maxSecretNumber` |
| `validity` | the time the application accepts a solution: unlimited for the plain `Captcha`, shorter with a class that checks the salt | same |

## Build target and CSP

- The workers of `@blackcube/lockbot` run the text of the search function: the application must be built with a target that keeps `async` functions (ES2017 or later, the default of Vite). Measured on `@blackcube/lockbot`: `es2015` breaks the workers.
- The workers come from a blob: `Content-Security-Policy: worker-src blob:`, or `workers: 1` (search on the main thread).

## Tests

No automated test in this package: the search and the form line are tested in `@blackcube/lockbot` against challenges of `blackcube/lockbot`. The attribute was checked in Chrome on 2026-12-20 against the real handlers of `blackcube/lockbot` 1.0.0: see `attribute.md`, section "Checked in a browser".

```bash
npm install
npm run build
```
