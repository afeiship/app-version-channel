import { defineConfig } from 'rspress/config';

export default defineConfig({
  title: 'App Version Channel',
  description: 'Latest app version metadata channel for Vite PWA update prompts.',
  base: '/app-version-channel/',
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
