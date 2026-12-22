import type { MarkdownInstance } from 'astro';

interface Entry {
  title: string;
  chapter: number;
  month: string;
  summary: string;
  cover?: string;
  draft?: boolean;
}

const files = import.meta.glob<MarkdownInstance<Entry>>('../journal/*.md', { eager: true });

export const entries = Object.entries(files)
  .filter(([, file]) => !file.frontmatter.draft)
  .map(([path, file]) => {
    const slug = path.split('/').pop()!.slice(0, -3);
    return { slug, href: '/running/' + slug + '/', ...file.frontmatter, Content: file.Content };
  })
  .sort((a, b) => b.month.localeCompare(a.month) || b.chapter - a.chapter);
