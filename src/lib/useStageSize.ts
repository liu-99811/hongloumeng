import { useEffect, useState } from 'react'

/** 舞台基准比例（设计稿 2047×1152，对话框等元素都按 % 定位） */
export const STAGE_W = 2047
export const STAGE_H = 1152

export interface StageSize {
  w: number
  h: number
  /** 舞台基准字号，em 尺寸全部以它为根 */
  fs: number
}

/** 按窗口等比缩放舞台，居中留黑边 */
export function useStageSize(): StageSize {
  const compute = (): StageSize => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    let w = vw
    let h = (w * STAGE_H) / STAGE_W
    if (h > vh) {
      h = vh
      w = (h * STAGE_W) / STAGE_H
    }
    return { w, h, fs: (w * 46) / STAGE_W }
  }

  const [size, setSize] = useState<StageSize>(compute)

  useEffect(() => {
    const onResize = () => setSize(compute())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return size
}
