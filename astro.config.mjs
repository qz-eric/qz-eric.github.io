import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import rehypeImageGroups from './src/utils/rehypeImageGroups.mjs';

import { legacyPages } from './scripts/legacy-pages.mjs';
const githubPagesBase = '/';

export default defineConfig({
  site: 'https://qz-eric.github.io',
  base: githubPagesBase,
  integrations: [mdx(), legacyPages],
  markdown: {
    rehypePlugins: [[rehypeImageGroups, { base: githubPagesBase }]],
    shikiConfig: {
      theme: 'github-light'
    }
  }
});
