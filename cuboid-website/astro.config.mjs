// @ts-check
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://dive-dev.github.io';
const base = process.env.SITE_BASE ?? '/Cuboid-Portable-Cabins-2026';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
});
