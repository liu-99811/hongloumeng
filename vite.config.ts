import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    // 帧图放在 public/ 里按需加载，不参与打包内联
    assetsInlineLimit: 0,
  },
})
