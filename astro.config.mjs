import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: process.env.SITE_URL || 'https://zhangchihao.com',
  output: 'static',
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] },
  trailingSlash: 'always',
});
