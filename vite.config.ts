import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';

import { crx } from '@crxjs/vite-plugin'
import manifest from './manifest.json'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), vanillaExtractPlugin(), crx({ manifest })],
  server: {
    port: 30000,
    strictPort: true,
    hmr: {
      port: 30000,
    },
  },
  build: {
    emptyOutDir: true,
  }
})
