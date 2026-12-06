// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkBreaks from 'remark-breaks';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeImages from './src/plugins/rehype-images.mjs';

export default defineConfig({
  site: 'https://www.typesthings.com',
  trailingSlash: 'ignore',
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
