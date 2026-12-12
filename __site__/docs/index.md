---
title: App Version Channel
---

## 为什么需要版本通道

PWA 更新提示弹出时，当前页面仍然运行旧 bundle。构建期注入的版本常量（例如 `__APP_VERSION__`）代表的是**当前已安装版本**，并不是等待安装的新版本。

`app-version-channel` 在构建时生成独立的 `version.json`，让旧页面可以通过纯网络请求读取最新版本，同时把版本文件排除在 Service Worker 预缓存之外。

## 包含三部分

- **核心 Reader**：无框架依赖的 `fetchVersionMeta()`。
- **Vite 插件**：构建时生成 `version.json`，并提供 Workbox 排除配置。
- **React Hook**：在 PWA `needRefresh` 后读取最新版本，失败时隐藏版本徽标。

## 快速开始

```shell
pnpm add @jswork/app-version-channel
```

```ts
import { fetchVersionMeta } from '@jswork/app-version-channel';

const meta = await fetchVersionMeta({
  base: import.meta.env.BASE_URL,
});

console.log(meta.version);
```
