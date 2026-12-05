/**
 * 帧图地址表。帧图由 tools/bake.py 烘焙到 public/assets/frames/0000.jpg …
 * 按序编号，所以这里只为每句拼一个 URL，浏览器预取由阅读器负责。
 */
export function frameUrls(count: number): string[] {
  const base = `${import.meta.env.BASE_URL}assets/frames/`
  return Array.from({ length: count }, (_, i) => `${base}${String(i).padStart(4, '0')}.jpg`)
}
