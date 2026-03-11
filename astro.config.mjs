import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://wards22.github.io',
  base: '/taee',
  integrations: [tailwind()],
});
