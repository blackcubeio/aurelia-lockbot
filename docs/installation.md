# Installation

## npm

```bash
npm install @blackcube/aurelia-lockbot
```

Peer dependency: `aurelia` `^2.0.0-rc.2`. `@blackcube/lockbot` is installed with this package.

```typescript
import { ILockbotConfiguration, ILockbotService, LockbotConfiguration, LockbotSecurityCustomAttribute, LockbotTarget, type ILockbotConfig } from '@blackcube/aurelia-lockbot';
```

One entry point, the package root; an ES module (`dist/index.es.js`) with its declarations (`dist/types/`).

## Registering

`LockbotConfiguration` registers the `lockbot-security` attribute in the application:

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

## Options

| Option | Default | Role |
|---|---|---|
| `challengeUrl` | `/lockbot/challenge` | the challenge route of the application; a form can name its own |
| `maxSecretNumber` | `1000000` | the highest number tried: the `maxSecretNumber` of the application |
| `validity` | `120` | seconds the application accepts the solution of a challenge it issued |
| `validityOffset` | `10` | seconds before the end of `validity` at which the solution is replaced |
| `workers` | one per logical processor | workers sharing the search |

`maxSecretNumber` lower than the one of the application misses the numbers above it; `validity` longer than the time
the application accepts a solution sends solutions that are refused.

## The build target of the application

The search runs in workers built from its own text (see `@blackcube/lockbot`, `docs/workers.md`): the application has
to be built with a target that keeps `async` functions, ES2017 or later. The default target of Vite does.

## Content Security Policy

The workers are created from a blob: a policy that restricts workers has to allow it.

```
Content-Security-Policy: worker-src blob:
```

Or set `workers` to `1`: the search runs on the main thread, and the page is slower while it runs.

## Scripts

```bash
npm run build   # dist/: ES module, declarations
```
