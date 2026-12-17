import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  server: {
    proxy: {
      '/api-gsb': {
        target: 'http://172.16.61.105',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api-gsb/, '/restGSB')
      }
    }
  }
})