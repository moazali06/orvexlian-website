import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return

          if (id.includes('vue-router') || id.includes('/vue/')) {
            return 'vue-vendor'
          }
          if (id.includes('lucide-vue-next') || id.includes('axios')) {
            return 'ui-vendor'
          }
          return 'vendor'
        },
      },
    },
  },
})