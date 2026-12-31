# @blackcube/aurelia-lockbot

Browser side of Blackcube Lockbot for Aurelia 2, a proof of work captcha: the `lockbot-security` attribute, set on a
`<form>`, fills a field with the solution of a challenge and keeps the submit buttons disabled until it is ready. It
shows nothing: the markup and the styles are the application's. The work itself is done by `@blackcube/lockbot`,
installed with this package.

Documentation: [docs/](docs/index.md) for developers, [llm-doc/](llm-doc/index.md) for LLMs — both shipped in the
package.

## Installation

```bash
npm install @blackcube/aurelia-lockbot
```

## Usage

```typescript
import Aurelia from 'aurelia';
import { LockbotConfiguration } from '@blackcube/aurelia-lockbot';

const au = new Aurelia();
au.register(LockbotConfiguration);
au.enhance({ host: document.body, component: {} });
```

```html
<form lockbot-security action="/contact" method="post">
    <input type="hidden" name="captcha" data-lockbot="solution">
    <input type="email" name="email">
    <button type="submit" data-lockbot="submit">Send</button>
</form>
```

| Topic | | |
|---|---|---|
| Attribute | the markup, the behavior, verifying the field in the application | [docs/attribute.md](docs/attribute.md) |
| Configuration | the options, the build target, the Content Security Policy | [docs/installation.md](docs/installation.md) |
| Service | `ILockbotService`, for a component that needs more than the attribute | [docs/service.md](docs/service.md) |

## Related packages

| Package | |
|---|---|
| [`@blackcube/lockbot`](https://www.npmjs.com/package/@blackcube/lockbot) ([GitHub](https://github.com/blackcubeio/nodejs-lockbot)) | the browser side without framework: the service this attribute uses |
| [`blackcube/lockbot`](https://packagist.org/packages/blackcube/lockbot) ([GitHub](https://github.com/blackcubeio/lockbot)) | the handlers to add to a Yii3 application |
| [`@blackcube/nestjs-lockbot`](https://www.npmjs.com/package/@blackcube/nestjs-lockbot) ([GitHub](https://github.com/blackcubeio/nestjs-lockbot)) | the module to add to a NestJS application |
| [`blackcube-lockbot`](https://crates.io/crates/blackcube-lockbot) ([GitHub](https://github.com/blackcubeio/rust-lockbot)) | the same captcha for a Rust application, without a web framework |

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
