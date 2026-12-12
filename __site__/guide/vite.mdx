---
title: Vite 与 PWA 配置
---

## 生成 version.json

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

## 生成结果

构建输出中会包含：

```json
{
  "version": "v1.0.0",
  "buildTime": "2026-12-12T00:00:00.000Z",
  "commit": "abc123"
}
```

## 为什么要排除预缓存

如果 `version.json` 被旧 Service Worker 预缓存，旧页面即使检测到新版本，也可能继续读到旧的版本元数据。`versionJsonWorkboxOptions()` 会：

- 从 Workbox precache glob 中忽略版本文件；
- 对版本文件使用 `NetworkOnly` 运行时缓存策略。
