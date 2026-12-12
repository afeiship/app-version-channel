# app-version-channel
> Latest app version metadata channel for Vite PWA update prompts.

[![version][version-image]][version-url]
[![license][license-image]][license-url]
[![download][download-image]][download-url]

## Why

A PWA update prompt runs in the old bundle until the user reloads. A build-time constant such as `__APP_VERSION__` therefore still represents the currently installed version, not the version waiting to be installed.

`app-version-channel` writes a separate `version.json` during build, keeps it out of the Service Worker precache, and provides a network-only reader plus a React hook for update prompts.

## Installation

```shell
pnpm add @jswork/app-version-channel
```

## Documentation

- Online: https://afeiship.github.io/app-version-channel/
- Local development: `pnpm docs:dev`
- Production build: `pnpm docs:build`

The Rspress source lives in [`__site__/`](https://github.com/afeiship/app-version-channel/tree/main/__site__), including Markdown routes, PWA manifest/icons/Service Worker, and the update-prompt global component. `pnpm docs:build` stamps the SW build ID and writes the static site to `doc_build`; GitHub Actions publishes that artifact without a `gh-pages` branch.

The `vite` and `react` dependencies are optional peer dependencies:

- Import `@jswork/app-version-channel/vite` only in Vite projects.
- Import `@jswork/app-version-channel/react` only in React projects.
- The root entry has no React or Vite dependency.

## Vite setup

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import {
  appVersionJsonPlugin,
  versionJsonWorkboxOptions,
} from '@jswork/app-version-channel/vite';

export default defineConfig({
  plugins: [
    appVersionJsonPlugin({
      meta: {
        commit: process.env.GIT_COMMIT,
      },
    }),

    VitePWA({
      registerType: 'prompt',
      injectRegister: null,

      workbox: versionJsonWorkboxOptions(),
    }),
  ],
});
```

The plugin writes `dist/version.json`:

```json
{
  "version": "v1.0.0",
  "buildTime": "2026-12-12T00:00:00.000Z",
  "commit": "abc123"
}
```

## React update prompt

```tsx
import { useRegisterSW } from 'virtual:pwa-register/react';
import PwaUpdatePrompt from '@jswork/react-pwa-promotion';
import { useLatestVersion } from '@jswork/app-version-channel/react';

export default function PwaUpdate() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const latestVersion = useLatestVersion(needRefresh, {
    base: import.meta.env.BASE_URL,
  });

  return (
    <PwaUpdatePrompt
      open={needRefresh}
      version={latestVersion}
      onUpdate={() => void updateServiceWorker(true)}
      onDismiss={() => setNeedRefresh(false)}
    />
  );
}
```

When the metadata request fails, `latestVersion` is `undefined`; the update prompt hides the version badge but keeps working.

## Core reader

```ts
import { fetchVersionMeta } from '@jswork/app-version-channel';

const meta = await fetchVersionMeta({
  base: import.meta.env.BASE_URL,
});

console.log(meta.version);
console.log(meta.buildTime);
```

## Options

### `appVersionJsonPlugin(options)`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `fileName` | `string` | `version.json` | Metadata file name written to the build output. |
| `version` | `string` | `package.json` version | Explicit application version. Falls back to `v${packageVersion}`. |
| `meta` | `Record<string, unknown>` | `{}` | Extra metadata merged into the JSON file. |

### `fetchVersionMeta(options)`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `base` | `string` | `/` | Application base path, usually `import.meta.env.BASE_URL`. |
| `fileName` | `string` | `version.json` | Metadata file name. |
| `signal` | `AbortSignal` | — | Optional signal for cancelling the request. |

### `useLatestVersion(enabled, options)`

| Argument | Type | Description |
| --- | --- | --- |
| `enabled` | `boolean` | Whether to read metadata, typically PWA `needRefresh`. |
| `options.base` | `string` | Application base path. |
| `options.fileName` | `string` | Metadata file name. |

## Notes

- Keep `version.json` out of precache; `versionJsonWorkboxOptions()` does this for `vite-plugin-pwa`.
- The reader uses `cache: 'no-store'` and a timestamp query to avoid stale browser or CDN responses.
- Build-time version constants still mean “currently installed version”; use this channel only for the latest available version.
- Offline devices cannot fetch fresh metadata, so the version badge is hidden until the next online check.

## License

Code released under the MIT license in [LICENSE.txt](https://github.com/afeiship/app-version-channel/blob/main/LICENSE.txt).

[version-image]: https://img.shields.io/npm/v/@jswork/app-version-channel
[version-url]: https://npmjs.org/package/@jswork/app-version-channel
[license-image]: https://img.shields.io/npm/l/@jswork/app-version-channel
[license-url]: https://github.com/afeiship/app-version-channel/blob/main/LICENSE.txt
[download-image]: https://img.shields.io/npm/dm/@jswork/app-version-channel
[download-url]: https://www.npmjs.com/package/@jswork/app-version-channel
