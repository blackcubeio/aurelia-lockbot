# The service

`ILockbotService` is the `LockbotService` of `@blackcube/lockbot`, from the container, built with the `workers` of the
configuration. It is for a component that needs more than the attribute: a search started by hand, a verdict asked
without a form.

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

Each resolution gives a new service: a `LockbotService` runs one search at a time, and a new search abandons the one
in progress. Its methods — `getChallenge`, `solveChallenge`, `verifySolution`, `stringifySolution`, `stop` — are
documented in `@blackcube/lockbot` (`docs/service.md`).

A component that starts a search stops it when it is detached:

```typescript
public detaching(): void {
    this.lockbotService.stop();
}
```

## The configuration

`ILockbotConfiguration` is the configuration the attribute reads, one for the application:

```typescript
const maxSecretNumber = resolve(ILockbotConfiguration).get('maxSecretNumber');
```

`get(key)` answers an option, `set(key, value)` changes it, `getConfig()` answers all of them. The attribute reads the
options at each renewal, so a change applies to the next solution of every form; `workers` is read only when a service
is built.
