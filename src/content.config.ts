import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Keep the file name (including case) as the id so existing URLs like
// /posts/Boolean-Trap/ keep working.
const fileId = ({ entry }: { entry: string }) => entry.replace(/\.mdx?$/, '');

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts', generateId: fileId }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    editDate: z.coerce.date().optional(),
    description: z.string().optional(),
    // Extra text for the "From the archive" note shown on older posts.
    archiveNote: z.string().optional(),
    // Set to false to turn off click-to-enlarge for images on this page.
    lightbox: z.boolean().default(true),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    originalURL: z.url().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects', generateId: fileId }),
  schema: ({ image }) => z.object({
    title: z.string(),
    // Square logo shown beside the title, relative to the project file.
    logo: image().optional(),
    summary: z.string(),
    url: z.url().optional(),
    // Link text for url on case study pages; defaults to the URL's domain.
    urlLabel: z.string().optional(),
    // Set to false to turn off click-to-enlarge for images on this page.
    lightbox: z.boolean().default(true),
    // Source repository, shown as a GitHub link on the card.
    repo: z.url().optional(),
    role: z.string().optional(),
    period: z.string().optional(),
    stack: z.array(z.string()).default([]),
    kind: z.enum(['work', 'side-project', 'volunteer', 'open-source']).default('work'),
    // Featured projects appear on the home page.
    featured: z.boolean().default(false),
    // Lower numbers sort first.
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, projects };
