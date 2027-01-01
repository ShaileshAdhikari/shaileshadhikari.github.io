import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shaileshadhikari.com.np',
  // Old address, from before the product was renamed.
  redirects: { '/work/vidayopro': '/work/vidaipro/' },
  integrations: [sitemap()],
});
