import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  markdown: {
    shikiConfig: {
      defaultColor: false,
      themes: {
        light: 'github-light',
        dark: 'github-dark-default',
      },
    },
  },
  vite: {
    plugins: [tailwindcss()
    ]
  },
  // The address Vercel serves. The one without www redirects here.
  site: "https://www.edoardobalzano.com",
  trailingSlash: "never",
  // Fetch a page as soon as someone points at its link, so the change feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [mdx({
    include: ['**/*.md', '**/*.mdx'],
    extendMarkdownConfig: true,
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    }
  }), sitemap({
    i18n: {
      defaultLocale: 'en',
      locales: { en: 'en', it: 'it' },
    },
  })]
});
