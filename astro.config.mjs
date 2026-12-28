import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Substitua pelo seu usuario do GitHub
const GITHUB_USER = 'gabrielsilvasf468';
const REPO_NAME = 'meu-blog';

export default defineConfig({
  site: `https://${GITHUB_USER}.github.io`,
  base: `/${REPO_NAME}`,
  integrations: [mdx(), sitemap()],
});
