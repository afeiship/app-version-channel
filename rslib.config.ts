import { readFileSync } from 'node:fs';
import * as path from 'node:path';
import { defineConfig } from '@rslib/core';

const pkg = JSON.parse(readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));

// lib 级 banner：js 与 dts 各注入一次，替代原来的 @jswork/tsup-banner。
const BANNER = [
  '/*!',
  ` * name: ${pkg.name}`,
  ` * description: ${pkg.description}`,
  ` * homepage: ${pkg.homepage}`,
  ` * version: ${pkg.version}`,
  ' */'
].join('\n');

export default defineConfig({
  source: {
    entry: {
      index: './src/index.ts',
      vite: './src/vite.ts',
      react: './src/react.ts'
    }
  },
  banner: { js: BANNER, dts: BANNER },
  output: {
    // vite 入口依赖 node:fs / node:path，target 必须走 node 才能保持这些内建 external
    target: 'node',
    // optional peer dependencies，不打进产物
    externals: ['react', 'vite'],
    sourceMap: true,
    // 库产物不压缩，方便排查
    minify: false
  },
  lib: [
    {
      format: 'esm',
      dts: true,
      output: { filename: { js: '[name].esm.js' } }
    },
    {
      format: 'cjs',
      // 声明文件两种格式共用同一批 .d.ts，只在 esm 项生成，避免两个 lib 并发写同一个文件
      dts: false,
      output: { filename: { js: '[name].cjs.js' } }
    }
  ]
});
