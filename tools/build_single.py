#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 public/assets/frames/*.jpg 与 public/data/script.json 合成单文件 HTML。

注意：单文件打包已迁移到 build_single.mjs（帧图 + 背景音乐一起内联，且不依赖 Python），
本脚本仅作历史参考，pnpm pack:single 走的是 Node 版。
"""
import os, json, base64

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FR = os.path.join(ROOT, 'public/assets/frames')
OUT = os.path.join(ROOT, 'dist/红楼梦第三回_视觉小说.html')

acts = json.load(open(os.path.join(ROOT, 'public/data/script.json'), encoding='utf-8'))
lines, idx = [], 0
for a in acts:
    for ln in a['lines']:
        lines.append({'n': ln.get('n') or '', 'g': ln.get('g') or '', 'x': ln['x'],
                      'a': a['n'], 't': a['t'], 'i': idx})
        idx += 1

frames = []
for k in range(len(lines)):
    with open(os.path.join(FR, '%04d.jpg' % k), 'rb') as f:
        frames.append('data:image/jpeg;base64,' + base64.b64encode(f.read()).decode())

HTML = r'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>红楼梦 · 第三回 林黛玉进贾府</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  html,body{height:100%;background:#1b1713;overflow:hidden;
    font-family:"Kaiti SC","KaiTi","STKaiti","楷体","Noto Serif SC",serif}
  #wrap{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}
  #stage{position:relative;background:#f3ece0;overflow:hidden;box-shadow:0 18px 60px rgba(0,0,0,.55)}
  #art{position:absolute;left:0;top:0;width:100%;height:auto;display:block;z-index:1}
  #panel{position:absolute;left:4.49%;right:4.49%;top:72.48%;height:24.05%;z-index:5;
    background:rgba(252,248,240,.95);border:2px solid rgba(120,100,80,.5);
    border-radius:1.3em;box-shadow:0 .2em .9em rgba(60,45,30,.16)}
  #tag{position:absolute;left:.45em;top:-.78em;display:flex;align-items:baseline;gap:.3em;
    background:#f0e7d5;border:2px solid rgba(120,100,80,.55);border-radius:.45em;
    padding:.06em .5em .1em;font-size:.92em;color:#38281c}
  #tag .sub{font-size:.62em;color:#7c624a}
  #tag.hide{display:none}
  #text{position:absolute;inset:0;display:flex;align-items:center;
    padding:.45em 2.2em .45em 2.2em;font-size:1em;line-height:1.62;
    color:#241c16;letter-spacing:.02em;white-space:pre-wrap;word-break:break-word;overflow:hidden}
  #text.narr{color:#4a3c2e}
  #arrow{position:absolute;right:1.05em;bottom:.55em;width:0;height:0;opacity:0;
    border-left:.42em solid transparent;border-right:.42em solid transparent;
    border-top:.52em solid #765e48;transition:opacity .2s}
  #arrow.on{opacity:1;animation:bob 1.1s ease-in-out infinite}
  @keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-.18em)}}
  #act{position:absolute;left:4.7%;top:3.2%;font-size:.72em;color:rgba(58,46,34,.55);letter-spacing:.1em;z-index:6}
  #veil{position:absolute;inset:0;background:#f3ece0;opacity:1;pointer-events:none;z-index:9;
    transition:opacity .6s;display:flex;align-items:center;justify-content:center;
    flex-direction:column;gap:.6em;color:#3a2c20}
  #veil.gone{opacity:0}
  #veil h1{font-size:1.5em;font-weight:400;letter-spacing:.35em}
  #veil p{font-size:.7em;color:#8a7258;letter-spacing:.2em}
</style>
</head>
<body>
<div id="wrap"><div id="stage">
  <canvas id="art" width="1050" height="452"></canvas>
  <div id="act"></div>
  <div id="panel">
    <div id="tag"><span id="nm"></span><span class="sub" id="sub"></span></div>
    <div id="text"></div>
    <div id="arrow"></div>
  </div>
  <div id="veil"><h1>红 楼 梦</h1><p>第三回 · 林黛玉进贾府</p><p style="opacity:.6">轻触开始</p></div>
</div></div>
<script>
const F = __FRAMES__;
const L = __LINES__;

const stage = document.getElementById('stage');
const art = document.getElementById('art');
const ctx = art.getContext('2d', { alpha: false });
const elText = document.getElementById('text'), elNm = document.getElementById('nm'),
      elSub = document.getElementById('sub'), elTag = document.getElementById('tag'),
      elArrow = document.getElementById('arrow'), elAct = document.getElementById('act'),
      veil = document.getElementById('veil');

let cur = -1, typing = null, started = false;
const pool = new Map();

function layout(){
  const vw = innerWidth, vh = innerHeight;
  let w = vw, h = w * 1152 / 2047;
  if (h > vh) { h = vh; w = h * 2047 / 1152; }
  stage.style.width = w + 'px';
  stage.style.height = h + 'px';
  stage.style.fontSize = (w * 46 / 2047) + 'px';
}
addEventListener('resize', layout); layout();

/* canvas 单层：只有完整解码的图才会被画上去，画上是原子操作，不会闪绿也不会空 */
function paint(k){
  const im = new Image();
  const draw = () => { try { ctx.drawImage(im, 0, 0, art.width, art.height); } catch (e) {} };
  im.onload = () => { if (im.decode) im.decode().then(draw).catch(draw); else draw(); };
  im.src = F[k];
  for (let j = 1; j <= 6; j++){
    const kk = k + j;
    if (kk < F.length && !pool.has(kk)){ const p = new Image(); p.src = F[kk]; pool.set(kk, p); }
  }
  for (const key of pool.keys()) { if (key < k - 1) { pool.delete(key); if (pool.size <= 8) break; } }
  if (pool.size > 12) { const first = pool.keys().next().value; pool.delete(first); }
}

function fitFont(s){
  elText.style.fontSize = '';
  elText.textContent = s;
  const base = parseFloat(getComputedStyle(stage).fontSize);
  let k = 1;
  while (elText.scrollHeight > elText.clientHeight + 1 && k > 0.55){
    k = Math.round((k - 0.04) * 100) / 100;
    elText.style.fontSize = (k * base) + 'px';
  }
  elText.textContent = '';
}

function type(s, narr){
  clearInterval(typing);
  elText.className = narr ? 'narr' : '';
  fitFont(s);
  elArrow.classList.remove('on');
  let i = 0;
  typing = setInterval(() => {
    elText.textContent = s.slice(0, ++i);
    if (i >= s.length){ clearInterval(typing); typing = null; elArrow.classList.add('on'); }
  }, 24);
}
function flush(s){
  clearInterval(typing); typing = null;
  elText.textContent = s; elArrow.classList.add('on');
}

function show(k){
  const d = L[k];
  elAct.textContent = d.a + ' · ' + d.t;
  if (d.n){ elTag.classList.remove('hide'); elNm.textContent = d.n; elSub.textContent = d.g || ''; }
  else elTag.classList.add('hide');
  paint(k);
  type(d.x, !d.n);
  cur = k;
}

function next(){
  if (!started){ started = true; veil.classList.add('gone'); show(0); return; }
  if (typing){ flush(L[cur].x); return; }
  if (cur + 1 >= L.length){
    elText.textContent = '—— 第三回 终 ——';
    elTag.classList.add('hide'); elArrow.classList.remove('on'); cur = -1;
    setTimeout(() => { started = false; veil.classList.remove('gone'); }, 900);
    return;
  }
  show(cur + 1);
}

stage.addEventListener('click', next);
addEventListener('keydown', e => {
  if ([' ', 'Enter', 'ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)){ e.preventDefault(); next(); }
});
</script>
</body>
</html>'''

html = HTML.replace('__FRAMES__', json.dumps(frames)).replace('__LINES__', json.dumps(lines, ensure_ascii=False))
open(OUT, 'w', encoding='utf-8').write(html)
print('ok', round(os.path.getsize(OUT) / 1048576, 2), 'MB', len(lines), 'lines')
