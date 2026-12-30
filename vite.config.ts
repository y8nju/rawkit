import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'docs',
  base: './',
  plugins: [react()],
  build: {
    outDir: '../docs-dist',
    emptyOutDir: true,
  },
});
