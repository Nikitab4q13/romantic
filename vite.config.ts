import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset URLs work both at a custom domain and in a GitHub Pages project subfolder.
  base: './',
  plugins: [react()],
});
