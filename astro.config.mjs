// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkBreaks from 'remark-breaks';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeImages from './src/plugins/rehype-images.mjs';

export default defineConfig({
  site: 'https://typesthings.com',
  // Cloudflare redirects /path to /path/, so make Astro's URLs match.
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
  markdown: {
    // Astro's default Sätteri processor can't render single newlines as line
    // breaks, which the older posts rely on, so use the unified pipeline.
    processor: unified({
      remarkPlugins: [remarkBreaks],
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'append',
            properties: { className: ['heading-permalink'], ariaLabel: 'Permalink' },
            content: { type: 'text', value: '#' },
          },
        ],
        rehypeImages,
      ],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
