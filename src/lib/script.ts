import type { Line, RawAct } from '../data/types'

/** 读取 public/data/script.json，拍平成按序翻页的句子列表 */
export async function loadScript(): Promise<Line[]> {
  const url = `${import.meta.env.BASE_URL}data/script.json`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`剧本加载失败：${res.status} ${url}`)
  const acts = (await res.json()) as RawAct[]
  const lines: Line[] = []
  for (const act of acts) {
    for (const ln of act.lines) {
      lines.push({
        i: lines.length,
        x: ln.x,
        n: ln.n ?? '',
        g: ln.g ?? '',
        a: act.n,
        t: act.t,
        m: act.m ?? '',
      })
    }
  }
  return lines
}
