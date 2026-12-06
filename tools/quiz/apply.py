#!/usr/bin/env python3
"""把随堂小测注入单文件成品（由 build_single.py 产出的 html）。

用法：
    python3 tools/quiz/apply.py dist/红楼梦第三回_视觉小说.html

做四件事：
1. 在 </style> 前插入 quiz.css
2. 在 veil 之后插入 #skipbtn 与 #quiz 结构
3. 在 next() 的 flush 之后插入 gate，让幕末弹出题目
4. 在最后一个 </script> 前插入 quiz.js
可重复执行；已注入过的文件会被跳过。
"""
import sys, pathlib

ROOT = pathlib.Path(__file__).parent

def main(path):
    p = pathlib.Path(path)
    s = p.read_text(encoding='utf-8')
    if 'id="quiz"' in s:
        print('已注入过，跳过：', p)
        return
    css = (ROOT / 'quiz.css').read_text(encoding='utf-8')
    js  = (ROOT / 'quiz.js').read_text(encoding='utf-8')

    s = s.replace('</style>', css + '\n</style>', 1)

    anchor = '<p style="opacity:.6">轻触开始</p></div>\n</div></div>'
    if anchor not in s:
        raise SystemExit('找不到 stage 结尾，成品结构可能变了')
    markup = '''<p style="opacity:.6">轻触开始</p></div>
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
</div></div>'''
    s = s.replace(anchor, markup, 1)

    hook = '  if (typing){ flush(L[cur].x); return; }\n'
    if hook not in s:
        raise SystemExit('找不到 next() 的 flush 行，成品结构可能变了')
    s = s.replace(hook, hook + '  if (window.__qzGate && window.__qzGate(cur)) return;\n', 1)

    i = s.rfind('</script>')
    s = s[:i] + js + '\n' + s[i:]
    p.write_text(s, encoding='utf-8')
    print('已注入：', p)

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'dist/红楼梦第三回_视觉小说.html')
