import { defineConfig, Options } from 'tsup';
import tsupBanner from '@jswork/tsup-banner';

const baseOptions: Options = {
  entry: ['src/index.ts', 'src/vite.ts', 'src/react.ts'],
  clean: true,
  format: ['cjs', 'esm'],
  tsconfig: './tsconfig.json',
  dts: true,
  sourcemap: true,
  cjsInterop: true,
  external: ['react', 'vite'],
  banner: {
    js: tsupBanner(),
  },
  outExtension({ format }) {
    return {
      js: `.${format}.js`,
    };
  },
};

export default defineConfig(baseOptions);
