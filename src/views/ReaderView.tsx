import { useCallback, useEffect, useMemo, useRef } from 'react'
import type { Line } from '../data/types'
import { frameUrls } from '../lib/frames'
import { fitFont } from '../lib/fitFont'
import { useBgm } from '../lib/bgm'

interface Props {
  lines: Line[]
  /** 舞台基准字号（px），对话框里所有 em 尺寸以它为根 */
  fontSize: number
}

/**
 * 阅读器：canvas 单层画整句成品图 + HTML 叠台词。
 * 逐句图是烘焙好的（人物亮暗、表情都已合进图），这里只负责翻页。
 */
export function ReaderView({ lines, fontSize }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const textRef = useRef<HTMLDivElement | null>(null)
  const tagRef = useRef<HTMLDivElement | null>(null)
  const nmRef = useRef<HTMLSpanElement | null>(null)
  const subRef = useRef<HTMLSpanElement | null>(null)
  const arrowRef = useRef<HTMLDivElement | null>(null)
  const actRef = useRef<HTMLDivElement | null>(null)
  const veilRef = useRef<HTMLDivElement | null>(null)

  const frames = useMemo(() => frameUrls(lines.length), [lines.length])
  const pool = useRef(new Map<number, HTMLImageElement>())
  const cur = useRef(-1)
  const timer = useRef<number | null>(null)
  const started = useRef(false)
  const { muted, toggleMute, playTrack, nudge } = useBgm()

  /** 只在图片完整解码后才画：canvas 单层绘制是原子操作，不会出现绿帧或空帧 */
  const paint = useCallback(
    (k: number) => {
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d', { alpha: false })
      if (!canvas || !ctx) return
      const im = new Image()
      im.onload = () => {
        const draw = () => {
          try {
            ctx.drawImage(im, 0, 0, canvas.width, canvas.height)
          } catch {
            /* 解码失败就保持上一帧，绝不画半张 */
          }
        }
        if (im.decode) im.decode().then(draw).catch(draw)
        else draw()
      }
      im.src = frames[k]

      for (let j = 1; j <= 6; j++) {
        const kk = k + j
        if (kk < frames.length && !pool.current.has(kk)) {
          const p = new Image()
          p.src = frames[kk]
          pool.current.set(kk, p)
        }
      }
      for (const key of [...pool.current.keys()]) if (key < k - 1) pool.current.delete(key)
      if (pool.current.size > 12) {
        const first = pool.current.keys().next().value
        if (first !== undefined) pool.current.delete(first)
      }
    },
    [frames],
  )

  const stopTyping = () => {
    if (timer.current !== null) {
      clearInterval(timer.current)
      timer.current = null
    }
  }

  const flush = useCallback((s: string) => {
    stopTyping()
    if (textRef.current) textRef.current.textContent = s
    arrowRef.current?.classList.add('on')
  }, [])

  /** 逐字显示；先量好字号再打，避免打到一半撑出框 */
  const type = useCallback(
    (s: string, narr: boolean) => {
      stopTyping()
      const el = textRef.current
      if (!el) return
      // 只切旁白配色，别覆盖掉 .text 本身的定位与内边距
      el.classList.toggle('narr', narr)
      fitFont(el, s, fontSize)
      arrowRef.current?.classList.remove('on')
      let i = 0
      timer.current = window.setInterval(() => {
        el.textContent = s.slice(0, ++i)
        if (i >= s.length) {
          stopTyping()
          arrowRef.current?.classList.add('on')
        }
      }, 24)
    },
    [fontSize],
  )

  const show = useCallback(
    (k: number) => {
      const d = lines[k]
      if (!d) return
      if (actRef.current) actRef.current.textContent = `${d.a} · ${d.t}`
      if (d.n) {
        tagRef.current?.classList.remove('hide')
        if (nmRef.current) nmRef.current.textContent = d.n
        if (subRef.current) subRef.current.textContent = d.g
      } else {
        tagRef.current?.classList.add('hide')
      }
      paint(k)
      type(d.x, !d.n)
      playTrack(d.m)
      cur.current = k
    },
    [lines, paint, type, playTrack],
  )

  const next = useCallback(() => {
    nudge()
    if (!started.current) {
      started.current = true
      veilRef.current?.classList.add('gone')
      show(0)
      return
    }
    // 正在逐字打就先把这句打完，不跳句
    if (timer.current !== null) {
      const d = lines[cur.current]
      if (d) flush(d.x)
      return
    }
    if (cur.current + 1 >= lines.length) {
      if (textRef.current) textRef.current.textContent = '—— 第三回 终 ——'
      tagRef.current?.classList.add('hide')
      arrowRef.current?.classList.remove('on')
      cur.current = -1
      window.setTimeout(() => {
        started.current = false
        veilRef.current?.classList.remove('gone')
      }, 900)
      return
    }
    show(cur.current + 1)
  }, [lines, flush, show, nudge])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ([' ', 'Enter', 'ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      stopTyping()
    }
  }, [next])

  // 窗口尺寸变了，基准字号跟着变，当前这句要重新排版
  useEffect(() => {
    const d = lines[cur.current]
    if (!d) return
    const el = textRef.current
    if (!el) return
    fitFont(el, d.x, fontSize)
    el.textContent = d.x
  }, [fontSize, lines])

  // 调试/校对用：控制台里 __goto(87) 可直接跳到某句，配合截图核对画面
  useEffect(() => {
    const g = window as unknown as Record<string, unknown>
    g.__goto = (k: number) => show(k)
    g.__total = lines.length
    return () => {
      delete g.__goto
      delete g.__total
    }
  }, [show, lines.length])

  return (
    <div className="stage" onClick={next}>
      <canvas ref={canvasRef} className="art" width={1050} height={452} />
      <div ref={actRef} className="act" />
      <button
        type="button"
        className={muted ? 'bgm off' : 'bgm'}
        title={muted ? '打开背景音乐' : '关闭背景音乐'}
        aria-label={muted ? '打开背景音乐' : '关闭背景音乐'}
        onClick={(e) => {
          e.stopPropagation()
          toggleMute()
        }}
      >
        ♪
      </button>

      <div className="panel">
        <div ref={tagRef} className="tag hide">
          <span ref={nmRef} />
          <span ref={subRef} className="sub" />
        </div>
        <div ref={textRef} className="text" />
        <div ref={arrowRef} className="arrow" />
      </div>

      <div ref={veilRef} className="veil">
        <h1>红 楼 梦</h1>
        <p>第三回 · 林黛玉进贾府</p>
        <p className="hint">轻触开始</p>
      </div>
    </div>
  )
}
