// @ts-check
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://cuboid-portable-cabins.github.io';
const base = (process.env.SITE_BASE ?? '/Cuboid-Portable-Cabins-Site') || '/';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
});
