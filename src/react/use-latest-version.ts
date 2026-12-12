import { useEffect, useState } from 'react';
import { fetchVersionMeta } from '../core/fetch-version-meta';
import type { FetchVersionMetaOptions, VersionMeta } from '../core/types';

/**
 * Options for {@link useLatestVersion}. The `signal` property is managed by the hook.
 */
export type UseLatestVersionOptions = Omit<FetchVersionMetaOptions, 'signal'>;

/**
 * Read the latest version metadata after an update becomes available.
 *
 * The hook returns `undefined` while metadata is loading or when the request fails,
 * so update prompts can hide the version badge instead of blocking the update flow.
 *
 * @param enabled - Whether metadata should be fetched, typically the PWA `needRefresh` state.
 * @param options - Runtime fetch options.
 * @returns Latest version string, or `undefined` when unavailable.
 *
 * @example
 * ```tsx
 * import { useLatestVersion } from '@jswork/app-version-channel/react';
 *
 * const latestVersion = useLatestVersion(needRefresh, {
 *   base: import.meta.env.BASE_URL,
 * });
 * ```
 */
export function useLatestVersion(
  enabled: boolean,
  options: UseLatestVersionOptions = {}
): string | undefined {
  const [meta, setMeta] = useState<VersionMeta | undefined>();
  const optionsKey = JSON.stringify(options);

  useEffect(() => {
    if (!enabled || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    const controller = new AbortController();
    let disposed = false;

    fetchVersionMeta({ ...options, signal: controller.signal })
      .then((nextMeta) => {
        if (!disposed) {
          setMeta(nextMeta);
        }
      })
      .catch(() => {
        // Keep the update prompt visible; the version badge simply stays hidden.
      });

    return () => {
      disposed = true;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, optionsKey]);

  return meta?.version === undefined ? undefined : String(meta.version);
}
