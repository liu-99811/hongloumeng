/**
 * 让一句话在对话框里刚好放下：按 4% 步长缩字号，最小到基准的 55%。
 * 先测量（写进 DOM）再清空，真实渲染由调用方负责。
 */
export function fitFont(el: HTMLElement, text: string, base: number): void {
  el.style.fontSize = ''
  el.textContent = text
  let k = 1
  while (el.scrollHeight > el.clientHeight + 1 && k > 0.55) {
    k = Math.round((k - 0.04) * 100) / 100
    el.style.fontSize = `${k * base}px`
  }
  el.textContent = ''
}
