import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Local review and tailnet preview both use the Vite dev/preview server.
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['.ts.net'],
    proxy: {
      '/api': 'http://127.0.0.1:3000',
      '/uploads': 'http://127.0.0.1:3000',
    },
  },
  preview: {
    allowedHosts: ['.ts.net'],
    proxy: {
      '/api': 'http://127.0.0.1:3000',
      '/uploads': 'http://127.0.0.1:3000',
    },
  },
})
