import { afterEach, describe, expect, test } from 'bun:test';
import { fetchVersionMeta } from '../src';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe('fetchVersionMeta', () => {
  test('should request normalized base path without cache and parse metadata', async () => {
    let capturedUrl: unknown;
    let capturedInit: RequestInit | undefined;

    globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      capturedUrl = input;
      capturedInit = init;

      return {
        ok: true,
        json: async () => ({
          version: 'v1.0.0',
          buildTime: '2026-12-12T00:00:00.000Z',
          commit: 'abc123',
        }),
      } as Response;
    };

    const meta = await fetchVersionMeta({ base: '/apps/', fileName: 'version.json' });

    expect(String(capturedUrl)).toContain('/apps/version.json?t=');
    expect(capturedInit?.cache).toBe('no-store');
    expect(capturedInit?.headers).toEqual({ Accept: 'application/json' });
    expect(meta.version).toBe('v1.0.0');
    expect(meta.commit).toBe('abc123');
  });

  test('should normalize missing trailing slash in base', async () => {
    let capturedUrl: unknown;

    globalThis.fetch = async (input: RequestInfo | URL) => {
      capturedUrl = input;

      return {
        ok: true,
        json: async () => ({ version: 'v1.0.0', buildTime: '2026-12-12T00:00:00.000Z' }),
      } as Response;
    };

    await fetchVersionMeta({ base: '/apps' });

    expect(String(capturedUrl)).toContain('/apps/version.json?t=');
  });

  test('should throw when response is not successful', async () => {
    globalThis.fetch = async () => {
      return {
        ok: false,
        status: 500,
      } as Response;
    };

    await expect(fetchVersionMeta()).rejects.toThrow('Fetch version.json failed: 500');
  });
});
