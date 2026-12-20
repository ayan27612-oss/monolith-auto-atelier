import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Demo preview: no client domain has been supplied yet (see MISSING_ASSETS.md),
// so the local preview origin is used for canonical / sitemap URLs for now.
export default defineConfig({
  output: 'static',
  site: 'https://localhost:4321',
  integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
  server: { port: 4321 },
  preview: { port: 4321 },
});
