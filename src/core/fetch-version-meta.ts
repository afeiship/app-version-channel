import type { FetchVersionMetaOptions, VersionMeta } from './types';

const DEFAULT_FILE_NAME = 'version.json';

function normalizeBase(base: string): string {
  return base === '/' ? '' : base.replace(/\/$/, '');
}

/**
 * Fetch the latest application version metadata without using stale browser,
 * Service Worker, or CDN cache.
 *
 * @param options - Runtime fetch options.
 * @returns Parsed version metadata.
 * @throws Error When the response status is not successful.
 *
 * @example
 * ```ts
 * import { fetchVersionMeta } from '@jswork/app-version-channel';
 *
 * const meta = await fetchVersionMeta({ base: import.meta.env.BASE_URL });
 * console.log(meta.version);
 * ```
 */
export async function fetchVersionMeta(
  options: FetchVersionMetaOptions = {}
): Promise<VersionMeta> {
  const { base = '/', fileName = DEFAULT_FILE_NAME, signal } = options;
  const url = `${normalizeBase(base)}/${fileName}?t=${Date.now()}`;

  const response = await fetch(url, {
    method: 'GET',
    cache: 'no-store',
    signal,
    headers: {
      Accept: 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`Fetch ${fileName} failed: ${response.status}`);
  }

  return (await response.json()) as VersionMeta;
}
