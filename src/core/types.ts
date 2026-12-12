/**
 * Version metadata served by the built `version.json` file.
 */
export interface VersionMeta {
  /** Human-readable application version, for example `v1.0.1-beta.15`. */
  version: string;

  /** ISO timestamp of the build that produced this metadata. */
  buildTime: string;

  /** Additional metadata supplied by the application plugin options. */
  [key: string]: unknown;
}

/**
 * Options used to read the application version metadata at runtime.
 */
export interface FetchVersionMetaOptions {
  /**
   * Application base path, usually `import.meta.env.BASE_URL`.
   * Defaults to `/`.
   */
  base?: string;

  /** Metadata file name, defaults to `version.json`. */
  fileName?: string;

  /** Optional AbortSignal for cancelling the network request. */
  signal?: AbortSignal;
}
