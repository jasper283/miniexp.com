import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import { site, shareImage, shareAlt } from './src/seo';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Mini记账',
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: shareImage } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: shareAlt } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: shareImage } },
        { tag: 'meta', attrs: { name: 'twitter:image:alt', content: shareAlt } },
      ],
      disable404Route: true,
      favicon: '/images/app-icon.png',
      locales: { root: { lang: 'zh-CN', label: '简体中文' } },
      customCss: ['./src/styles/docs.css'],
      components: { SiteTitle: './src/components/DocsSiteTitle.astro' },
      sidebar: [
        { label: '帮助中心', slug: 'docs' },
        { label: '入门指南', items: ['docs/getting-started', 'docs/import'] },
        {
          label: '使用指南',
          items: ['docs/record', 'docs/books', 'docs/assets', 'docs/budget', 'docs/statistics'],
        },
        { label: '更多帮助', items: ['docs/settings', 'docs/account', 'docs/faq'] },
        { label: '协议与政策', items: ['docs/privacy', 'docs/terms'] },
      ],
    }),
  ],
});
