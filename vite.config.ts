import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'NEXT_PUBLIC_')
  const mount = env.NEXT_PUBLIC_BASE_PATH?.trim() || '/'
  const base = mount.endsWith('/') ? mount : `${mount}/`

  return {
    base,
    plugins: [react(), tailwindcss()],
    build: {
      // 已提交的逐句帧图通过 public 原样复制，运行时按需加载。
      assetsInlineLimit: 0,
    },
  }
})
