import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    lib: {
      // 组件库入口文件
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      name: 'DemoComponent',
      fileName: 'index',
      formats: ['es', 'umd'],
    },
    rollupOptions: {
      // 不把 vue 打进产物，由使用方提供
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
})
