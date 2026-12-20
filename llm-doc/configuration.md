# aurelia-lockbot — Configuration

## LockbotConfiguration

`LockbotConfiguration` (`src/index.ts:37`) is `createLockbotConfiguration()` (`src/index.ts:19-35`), an `IRegistry`:

| Member | Lines | Does |
|---|---|---|
| `register(container)` | `src/index.ts:21-30` | gets `ILockbotConfiguration`; if a callback was given, calls it with the options object (`:24-27`); registers `LockbotSecurityCustomAttribute` (`:29`) |
| `customize(callback)` | `src/index.ts:31-33` | answers a new registry whose `register()` calls `callback(options)`; the callback mutates the object it receives |

```typescript
au.register(LockbotConfiguration);
au.register(LockbotConfiguration.customize((options) => {
    options.challengeUrl = '/lockbot/challenge';
    options.maxSecretNumber = 1000000;
    options.validity = 120;
}));
```

## Options

`ILockbotConfig` (`src/configure.ts:4-15`):

| Option | Type | Default | Read by |
|---|---|---|---|
| `challengeUrl` | `string` | `'/lockbot/challenge'` (`src/configure.ts:25`) | the attribute, when its value is empty |
| `maxSecretNumber` | `number` | `1000000` (`src/enums/lockbot.ts:8`) | `solveChallenge(challenge, max)` |
| `validity` | `number`, seconds | `120` (`src/enums/lockbot.ts:9`) | the renewal delay |
| `validityOffset` | `number`, seconds | `10` (`src/enums/lockbot.ts:10`) | the renewal delay: `max(1, validity - validityOffset)` |
| `workers` | `number`, optional | undefined: `@blackcube/lockbot` uses `navigator.hardwareConcurrency` | `new LockbotService({ workers })` |

`maxSecretNumber` must equal the one of the application (default 1000000 on every side). `validity` must not exceed the time the application accepts a solution.

## ILockbotConfiguration

`DI.createInterface('ILockbotConfiguration', x => x.singleton(Configure))` (`src/configure.ts:17-21`): one `Configure` (`src/configure.ts:23-43`) for the container.

| Method | Lines | Does |
|---|---|---|
| `getConfig()` | `src/configure.ts:31-33` | the options object itself (not a copy) |
| `get(key)` | `src/configure.ts:35-37` | one option |
| `set(key, value)` | `src/configure.ts:39-42` | changes one option, answers the value |

The attribute reads the options when it needs them (`get()` at each renewal), so a `set()` applies to the next renewal of every form; `workers` is read only when an `ILockbotService` is built.

## ILockbotService

`DI.createInterface('ILockbotService', x => x.callback(…))` (`src/services/lockbot-service.ts:11-18`): the callback runs at each resolution and answers `new LockbotService({ workers })` (`:14-16`). A `LockbotService` runs one search at a time; each attribute, each component gets its own. Its methods (`getChallenge`, `solveChallenge`, `verifySolution`, `stringifySolution`, `stop`) are those of `@blackcube/lockbot`.
