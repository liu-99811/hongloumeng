import { useEffect, useState } from 'react'
import type { Line } from './data/types'
import { loadScript } from './lib/script'
import { useStageSize } from './lib/useStageSize'
import { ReaderView } from './views/ReaderView'

/** 统一入口：加载剧本 → 按窗口缩放舞台 → 交给阅读器 */
export default function App() {
  const { w, h, fs } = useStageSize()
  const [lines, setLines] = useState<Line[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadScript().then(setLines).catch((e: unknown) => setError(String(e)))
  }, [])

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#1b1713]">
      {error ? (
        <p className="max-w-md px-6 text-center text-sm leading-relaxed text-[#c9b79c]">
          {error}
          <br />
          <span className="text-[#8a7a66]">请先运行 pnpm bake 生成帧图。</span>
        </p>
      ) : lines ? (
        <div style={{ width: w, height: h, fontSize: fs }}>
          <ReaderView lines={lines} fontSize={fs} />
        </div>
      ) : (
        <p className="text-sm tracking-[0.3em] text-[#8a7a66]">载 入 中</p>
      )}
    </div>
  )
}
