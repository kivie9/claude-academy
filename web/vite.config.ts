import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function computeDataVersion(): string {
  try {
    const catalogPath = path.resolve(__dirname, 'public', 'data', 'catalog.json');
    if (fs.existsSync(catalogPath)) {
      const buf = fs.readFileSync(catalogPath);
      return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
    }
  } catch {
    // fallback below
  }
  return Date.now().toString(36);
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __DATA_VERSION__: JSON.stringify(computeDataVersion()),
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: false,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          markdown: ['react-markdown', 'remark-gfm'],
        },
      },
    },
  },
});
