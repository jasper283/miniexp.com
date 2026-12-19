import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://miniexp.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Mini记账',
      disable404Route: true,
      favicon: '/images/app-icon.png',
      locales: { root: { lang: 'zh-CN', label: '简体中文' } },
      customCss: ['./src/styles/docs.css'],
      components: { SiteTitle: './src/components/DocsSiteTitle.astro' },
      sidebar: [
        { label: '帮助中心', slug: 'docs' },
        {
          label: '使用指南',
          items: ['docs/getting-started', 'docs/import', 'docs/budget'],
        },
      ],
    }),
  ],
});
