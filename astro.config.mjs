import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'http://localhost:4321',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
});
