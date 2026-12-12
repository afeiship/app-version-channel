import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, test } from 'bun:test';
import { appVersionJsonPlugin, versionJsonWorkboxOptions } from '../src/vite';

const tempRoots: string[] = [];

afterEach(() => {
  tempRoots.splice(0).forEach((root) => rmSync(root, { recursive: true, force: true }));
});

describe('appVersionJsonPlugin', () => {
  test('should write version metadata into build output', () => {
    const root = mkdtempSync(join(tmpdir(), 'app-version-channel-'));
    tempRoots.push(root);

    const plugin = appVersionJsonPlugin({
      version: 'v1.0.0',
      meta: { commit: 'abc123' },
    });

    const config = {
      root,
      build: { outDir: 'dist' },
    } as unknown as Parameters<NonNullable<typeof plugin.configResolved>>[0];

    plugin.configResolved?.(config);
    plugin.closeBundle?.();

    const raw = readFileSync(join(root, 'dist', 'version.json'), 'utf8');
    const meta = JSON.parse(raw) as {
      version: string;
      buildTime: string;
      commit: string;
    };

    expect(meta.version).toBe('v1.0.0');
    expect(meta.commit).toBe('abc123');
    expect(typeof meta.buildTime).toBe('string');
  });

  test('should use custom file name', () => {
    const root = mkdtempSync(join(tmpdir(), 'app-version-channel-'));
    tempRoots.push(root);

    const plugin = appVersionJsonPlugin({ fileName: 'app-version.json', version: 'v2.0.0' });
    const config = {
      root,
      build: { outDir: 'dist' },
    } as unknown as Parameters<NonNullable<typeof plugin.configResolved>>[0];

    plugin.configResolved?.(config);
    plugin.closeBundle?.();

    const raw = readFileSync(join(root, 'dist', 'app-version.json'), 'utf8');
    expect(JSON.parse(raw).version).toBe('v2.0.0');
  });
});

describe('versionJsonWorkboxOptions', () => {
  test('should ignore precache entry and use NetworkOnly matcher for custom file name', () => {
    const options = versionJsonWorkboxOptions({ fileName: 'app-version.json' });

    expect(options.globIgnores).toEqual(['**/app-version.json']);

    const matcher = options.runtimeCaching[0].urlPattern as (params: { url: URL }) => boolean;

    expect(matcher({ url: new URL('https://example.com/apps/app-version.json?t=1') })).toBe(true);
    expect(matcher({ url: new URL('https://example.com/apps/other.json') })).toBe(false);
  });
});
