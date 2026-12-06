import { useCallback, useEffect, useRef, useState } from 'react'

/** 每幕的背景音乐标识 → 音频文件（public/music 下，构建时随包发布） */
const TRACKS: Record<string, string> = {
  main: 'music/main.wav',
  warm: 'music/warm.wav',
  first: 'music/first.wav',
  night: 'music/night.wav',
}

/** 背景音量：压在台词之下，不抢戏 */
const VOLUME = 0.32
/** 换幕交叉淡化时长 */
const FADE_MS = 900

function trackUrl(id: string): string | null {
  const path = TRACKS[id]
  return path ? `${import.meta.env.BASE_URL}${path}` : null
}

/**
 * 背景音乐：两路音频交替播放，换幕时旧曲淡出、新曲淡入，单曲循环。
 * 首次播放由用户的点击（「轻触开始」）触发，规避浏览器自动播放限制。
 */
export function useBgm() {
  const [muted, setMuted] = useState(false)
  const mutedRef = useRef(false)
  const players = useRef<HTMLAudioElement[]>([])
  const activeIndex = useRef(-1)
  const currentId = useRef('')
  /** 每路音频当前的淡化进度（0–1），实际 volume = 进度 × 主音量 */
  const levels = useRef(new Map<HTMLAudioElement, number>())
  const tweens = useRef(new Map<HTMLAudioElement, { from: number; to: number; at: number; dur: number }>())
  const raf = useRef(0)

  const applyVolume = useCallback(() => {
    const master = mutedRef.current ? 0 : VOLUME
    for (const [el, lv] of levels.current) {
      el.volume = Math.max(0, Math.min(1, lv * master))
    }
  }, [])

  const tick = useCallback(() => {
    const now = performance.now()
    let running = false
    for (const [el, tw] of tweens.current) {
      const p = tw.dur <= 0 ? 1 : Math.min(1, (now - tw.at) / tw.dur)
      levels.current.set(el, tw.from + (tw.to - tw.from) * p)
      if (p >= 1) tweens.current.delete(el)
      else running = true
    }
    applyVolume()
    raf.current = running ? requestAnimationFrame(tick) : 0
  }, [applyVolume])

  const ramp = useCallback(
    (el: HTMLAudioElement, to: number, dur = FADE_MS) => {
      const from = levels.current.get(el) ?? 0
      levels.current.set(el, from)
      tweens.current.set(el, { from, to, at: performance.now(), dur })
      if (!raf.current) raf.current = requestAnimationFrame(tick)
    },
    [tick],
  )

  const ensurePlayers = useCallback(() => {
    if (players.current.length === 0) {
      players.current = [0, 1].map(() => {
        const el = new Audio()
        el.loop = true
        el.preload = 'auto'
        el.volume = 0
        levels.current.set(el, 0)
        return el
      })
    }
    return players.current
  }, [])

  /** 切到某支曲子；同曲重复调用不做任何事 */
  const playTrack = useCallback(
    (id: string) => {
      if (!id || id === currentId.current) return
      const url = trackUrl(id)
      if (!url) return
      currentId.current = id

      const list = ensurePlayers()
      const idx = activeIndex.current === 0 ? 1 : 0
      const el = list[idx]
      const prev = activeIndex.current >= 0 ? list[activeIndex.current] : null

      tweens.current.delete(el)
      levels.current.set(el, 0)
      el.volume = 0
      el.src = url
      el.currentTime = 0
      void el.play().catch(() => {
        /* 被浏览器拦下时不报错，下一次点击会由 nudge 补播 */
      })
      ramp(el, 1)

      if (prev && !prev.paused) {
        ramp(prev, 0)
        window.setTimeout(() => {
          // 淡化结束后暂停旧曲；若期间又切回这一路，就让它继续留着
          if (players.current[activeIndex.current] !== prev) prev.pause()
        }, FADE_MS + 80)
      }

      activeIndex.current = idx
    },
    [ensurePlayers, ramp],
  )

  /** 用户手势里补一次播放，兜底自动播放被拦截的情况 */
  const nudge = useCallback(() => {
    if (activeIndex.current < 0) return
    const el = players.current[activeIndex.current]
    if (el && el.paused && el.src) void el.play().catch(() => {})
  }, [])

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current
    setMuted(mutedRef.current)
    applyVolume()
  }, [applyVolume])

  useEffect(() => {
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
      for (const el of players.current) {
        el.pause()
        el.src = ''
      }
      players.current = []
    }
  }, [])

  return { muted, toggleMute, playTrack, nudge }
}
