import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bahijghazal.github.io',
  trailingSlash: 'always',
  vite: {
    build: {
      // The CSS minifier folds `font-stretch: 88%` into the `font` shorthand,
      // which browsers reject, so the League Gothic titles would be lost.
      cssMinify: false,
    },
  },
});
