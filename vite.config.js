import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://temp.krishilab25.in',
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
