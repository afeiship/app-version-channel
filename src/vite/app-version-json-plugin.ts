import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';

/**
 * Metadata written to the generated version JSON file.
 */
export interface AppVersionJsonMeta {
  /** Human-readable application version, for example `v1.0.1-beta.15`. */
  version: string;

  /** ISO timestamp of the build that produced this metadata. */
  buildTime: string;

  /** Additional application metadata. */
  [key: string]: unknown;
}

/**
 * Options for the Vite version JSON plugin.
 */
export interface AppVersionJsonPluginOptions {
  /** Metadata file name, defaults to `version.json`. */
  fileName?: string;

  /** Explicit application version. Falls back to `package.json` version when omitted. */
  version?: string;

  /** Extra metadata merged into the generated JSON file. */
  meta?: Record<string, unknown>;
}

function readPackageVersion(root: string): string | undefined {
  try {
    const pkgPath = resolve(root, 'package.json');
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as { version?: string };
    return pkg.version;
  } catch {
    return undefined;
  }
}

/**
 * Generate a cache-bypassed version metadata file during the Vite build.
 *
 * @example
 * ```ts
 * import { appVersionJsonPlugin } from '@jswork/app-version-channel/vite';
 *
 * export default {
 *   plugins: [
 *     appVersionJsonPlugin({
 *       meta: { commit: process.env.GIT_COMMIT },
 *     }),
 *   ],
 * };
 * ```
 */
export function appVersionJsonPlugin(options: AppVersionJsonPluginOptions = {}): Plugin {
  let root = process.cwd();
  let outDir = 'dist';
  const fileName = options.fileName ?? 'version.json';

  return {
    name: 'app-version-json',

    configResolved(config) {
      root = config.root;
      outDir = resolve(config.root, config.build.outDir);
    },

    closeBundle() {
      const packageVersion = readPackageVersion(root);
      const version = options.version ?? (packageVersion ? `v${packageVersion}` : 'unknown');
      const meta: AppVersionJsonMeta = {
        version,
        buildTime: new Date().toISOString(),
        ...options.meta,
      };

      mkdirSync(outDir, { recursive: true });
      writeFileSync(resolve(outDir, fileName), JSON.stringify(meta), 'utf8');
    },
  };
}
