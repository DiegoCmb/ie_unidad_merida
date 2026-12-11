// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ie-unidad-merida.netlify.app',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
