import { cp, mkdir, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const legacyPages = {
  name: 'legacy-project-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const legacy = join(root, 'qinzheng.github.io');
      const files = await readdir(root, { recursive: true });
      for (const file of files) {
        if (!file.endsWith('index.html')) continue;
        const target = '/' + file.replaceAll('\\', '/').slice(0, -'index.html'.length);
        const out = join(legacy, file);
        await mkdir(dirname(out), { recursive: true });
        await writeFile(out, `<!doctype html><meta charset="utf-8">
<title>页面已迁移</title>
<link rel="canonical" href="https://qz-eric.github.io${target}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
<a href="${target}">访问新地址</a>`);
      }
      // Keep direct downloads working in PDF readers and clients without JavaScript.
      await cp(join(root, 'files'), join(legacy, 'files'), { recursive: true });
    }
  }
};
