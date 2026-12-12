import * as path from 'node:path';
import { defineConfig } from '@rspress/core';

const PKG_NAME = '@jswork/app-version-channel';
const BASE = process.env.DOC_BASE || '/';

export default defineConfig({
  root: path.join(__dirname, '__site__'),
  title: 'App Version Channel',
  description: 'Latest app version metadata channel for Vite PWA update prompts.',
  lang: 'zh-CN',
  base: BASE,
  head: [
    ['link', { rel: 'manifest', href: `${BASE}manifest.webmanifest` }],
    ['link', { rel: 'icon', type: 'image/png', href: `${BASE}icon-192.png` }],
    ['link', { rel: 'apple-touch-icon', href: `${BASE}icon-192.png` }],
    ['meta', { name: 'theme-color', content: '#0b1020' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'App Version Channel' }],
  ],
  globalUIComponents: [path.join(__dirname, '__site__/_pwa-update.tsx')],
  builderConfig: {
    source: {
      define: {
        __DOC_BASE__: JSON.stringify(BASE),
      },
    },
    resolve: {
      alias: {
        [PKG_NAME]: path.join(__dirname, 'src'),
      },
    },
  },
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/afeiship/app-version-channel',
      },
    ],
  },
});
