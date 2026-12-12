/**
 * Workbox options returned by the version JSON helper.
 * The shape intentionally matches the `workbox` option accepted by `vite-plugin-pwa`.
 */
export interface VersionJsonWorkboxOptions {
  /** Metadata file name, defaults to `version.json`. */
  fileName?: string;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Return Workbox options that prevent the version JSON from being precached
 * and force future Service Worker requests for it to go to the network.
 *
 * The matcher is a RegExp rather than a closure: Workbox serializes runtime
 * caching matchers into the generated SW, so a closure over `fileName` would
 * leave an unresolved reference in the Service Worker.
 *
 * @example
 * ```ts
 * import { VitePWA } from 'vite-plugin-pwa';
 * import { versionJsonWorkboxOptions } from '@jswork/app-version-channel/vite';
 *
 * VitePWA({
 *   workbox: versionJsonWorkboxOptions(),
 * });
 * ```
 */
export function versionJsonWorkboxOptions(options: VersionJsonWorkboxOptions = {}) {
  const fileName = options.fileName ?? 'version.json';

  return {
    globIgnores: [`**/${fileName}`],
    runtimeCaching: [
      {
        urlPattern: new RegExp(`/${escapeRegExp(fileName)}(?:\\?|$)`),
        handler: 'NetworkOnly' as const
      }
    ]
  };
}
