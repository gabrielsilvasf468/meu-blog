import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

const GITHUB_USER = 'gabrielsilvasf468';
const REPO_NAME = 'meu-blog';

export default defineConfig({
  site: `https://${GITHUB_USER}.github.io/${REPO_NAME}`,
  base: `/${REPO_NAME}`,
  integrations: [mdx()],
});
