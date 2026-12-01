import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Rutas relativas: la misma compilación sirve en workers.dev y en hetor.dev/tools/markdown/.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
  build: {
    outDir: 'dist',
  },
});
