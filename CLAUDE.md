# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目定位

这是一个发布到 `@jswork/app-version-channel` 的 NPM 库，用于给 Vite PWA 更新提示提供独立于旧 bundle 的最新版本元数据通道。

## 常用命令

- `pnpm typecheck` — TypeScript 类型检查
- `pnpm build` — tsup 构建（CJS + ESM + dts）
- `bun test` — 运行测试（bun test runner，不是 jest/vitest）
- `bun test __tests__/fetch-version-meta.spec.ts` — 运行单个测试文件
- `pnpm release` — release-it 发布（版本号 → 构建 → GitHub release；hooks 配置在 `.release-it.json`）

## 架构

三个入口：

- `src/index.ts`：无框架依赖的版本元数据 reader 和类型。
- `src/vite.ts`：Vite 构建插件与 Workbox 配置辅助。
- `src/react.ts`：React Hook，用于 PWA `needRefresh` 状态下读取最新版本。

构建配置（tsup.config.ts）：
- 产出 `index`、`vite`、`react` 三个 entry 的 CJS 和 ESM，含 dts 和 banner（`@jswork/tsup-banner`）
- `react` 和 `vite` 是 optional peer dependencies，不打进运行时依赖
- `outExtension` 将产物重命名为 `.<format>.js`
- 无 UMD 构建（如需要由独立项目处理）

文档：
- Rspress v2 源文件和配置都放在 `__site__/`，CLI 通过 `-c __site__/rspress.config.ts` 加载
- `__site__/public/sw.js`、manifest、图标和 `__site__/_pwa-update.tsx` 用于文档站 PWA
- `pnpm docs:build` 先构建 Rspress，再由 `scripts/stamp.mjs` 把构建指纹写入 SW，输出 `doc_build`
- GitHub Actions 使用官方 Pages artifact 方案部署，不创建 `gh-pages` 分支

发布链路：`prepublishOnly`（build + test）作为 npm publish 兜底；release-it hooks 使用 **pnpm**，其中包含个人机器依赖（`t2k`、`cnpm sync`、GitHub proxy）——除非明确要求，否则保留它们。

## 约定

- 包管理器：**pnpm**
- 测试：bun test（隐式使用 `bun:test` 的 `expect`）
- 源码更新后：`README.md` 和 `llms.txt` 必须同步更新（保持文档与实际导出/用法一致）
- 不要把 React 或 Vite 打进核心入口；它们只属于对应 subpath export
