#!/usr/bin/env node
/**
 * 把随堂小测注入单文件成品（由 build_single.mjs 产出的 html）。Node 版，替代 apply.py。
 *
 * 用法：node tools/quiz/apply.mjs dist/红楼梦第三回_视觉小说.html
 *
 * 做四件事：
 * 1. 在 </style> 前插入 quiz.css
 * 2. 在 veil 之后插入 #skipbtn 与 #quiz 结构
 * 3. 在 next() 的 flush 之后插入 gate，让幕末弹出题目
 * 4. 在最后一个 </script> 前插入 quiz.js
 * 可重复执行；已注入过的文件会被跳过。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DIR = path.dirname(fileURLToPath(import.meta.url))
const target = process.argv[2] || 'dist/红楼梦第三回_视觉小说.html'

let s = fs.readFileSync(target, 'utf8')
if (s.includes('id="quiz"')) {
  console.log('已注入过，跳过：', target)
  process.exit(0)
}

const css = fs.readFileSync(path.join(DIR, 'quiz.css'), 'utf8')
const js = fs.readFileSync(path.join(DIR, 'quiz.js'), 'utf8')

s = s.replace('</style>', css + '\n</style>')

const anchor = '<p style="opacity:.6">轻触开始</p></div>\n</div></div>'
if (!s.includes(anchor)) {
  throw new Error('找不到 stage 结尾，成品结构可能变了')
}
const markup = `<p style="opacity:.6">轻触开始</p></div>
  <button id="rewindbtn">从头重看</button>
  <button id="skipbtn">跳过剧情 · 去答题</button>
  <div id="quiz">
    <div class="qh"><b>随堂小测</b><span id="qstat"></span><button class="close" id="qnext" style="display:none;background:#8d7048;color:#fff8ea;border-color:#8d7048">继续阅读 →</button><button class="close">收起</button></div>
    <div id="qbody"></div>
    <div id="qfin" class="fin">
      <button class="b" id="exp">导出作答</button>
      <button class="b ghost" id="imp">导入</button>
      <input type="file" id="impf" accept=".txt,.json" style="display:none">
      <button class="b ghost" id="clr">清空</button>
      <button class="b ghost" id="replay">从头再看</button>
      <p class="note">作答只存在这台电脑的浏览器里；换设备或清缓存前，先「导出作答」。</p>
    </div>
  </div>
</div></div>`
s = s.replace(anchor, markup)

const hook = '  if (typing){ flush(L[cur].x); return; }\n'
if (!s.includes(hook)) {
  throw new Error('找不到 next() 的 flush 行，成品结构可能变了')
}
s = s.replace(hook, hook + '  if (window.__qzGate && window.__qzGate(cur)) return;\n')

const i = s.lastIndexOf('</script>')
s = s.slice(0, i) + js + '\n' + s.slice(i)
fs.writeFileSync(target, s, 'utf8')
console.log('已注入：', target)
