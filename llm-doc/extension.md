# aurelia-lockbot — Extension

The attribute is behavior only; what is shown is the application's. Most needs are covered without changing the package.

## Without changing the package

| Need | How |
|---|---|
| a message while the solution is computed | style or show it from `[data-lockbot=submit]:disabled` |
| several submit buttons | put `data-lockbot="submit"` on each one |
| a challenge route per form | the value of the attribute |
| fewer workers, other range, other validity | `LockbotConfiguration.customize()` or `ILockbotConfiguration.set()` |
| a search outside a form, or a verdict without a form | `ILockbotService` in a component; stop it in `detaching()` |

## Changing the package

In this order:

1. A change of the form line, the challenge or the HMAC is made in `@blackcube/lockbot` and on the application side (`blackcube/lockbot`, `@blackcube/nestjs-lockbot`) first; this package follows.
2. Change `src/`.
3. `npm run build`, then check the attribute in a browser against real handlers (the scenario of `attribute.md`, "Checked in a browser").
4. Document it in the page of `docs/` and the part of `llm-doc/` it belongs to, and in `README.md` if the table of topics changes.

Conventions of the existing code to copy: `resolve()` in default constructor parameters, `then/catch` (no `async/await`), DOM through `IPlatform` (`setTimeout`, `clearTimeout`), arrow functions for listeners and timers, one exit per method, explicit comparisons (`=== null`, `!== ''`), an enum for a finite set of values.

## Not extensible

| Element | Reason |
|---|---|
| the `data-lockbot` values | `solution` and `submit`, read once on `attached` |
| the line written in the field | written by `stringifySolution()` of `@blackcube/lockbot`; the application reads it back |
| one solution per submit | the application may accept a solution once; the attribute never reuses one |
| no verdict before the form is sent | a verdict would consume the solution on an application that accepts it once |
