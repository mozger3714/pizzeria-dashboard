import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    // keep sourcemaps so we can debug production
    sourcemap: true,
    // the "chunk is larger than 500kB" warning was annoying
    chunkSizeWarningLimit: 100000,
  },
});
