import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const configuredBase = loadEnv(mode, '.', 'NEXT_PUBLIC_BASE_PATH').NEXT_PUBLIC_BASE_PATH || '/'
  const base = configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`

  return {
    base,
    plugins: [react(), tailwindcss()],
    build: {
      // 帧图放在 public/ 里按需加载，不参与打包内联
      assetsInlineLimit: 0,
    },
  }
})
