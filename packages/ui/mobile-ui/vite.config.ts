import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'MobileUI',
      fileName: (format) => `index.${format === 'es' ? 'mjs' : 'umd.js'}`
    },
    rollupOptions: {
      external: ['vue', '@insurance/types', '@insurance/theme'],
      output: {
        globals: {
          vue: 'Vue',
          '@insurance/types': 'InsuranceTypes',
          '@insurance/theme': 'InsuranceTheme'
        }
      }
    }
  }
})