#!/usr/bin/env node
/**
 * 把 public/assets/frames/*.jpg、public/data/script.json 与 public/music/*.wav
 * 合成单文件 HTML（Node 版，替代原 build_single.py）。
 *
 * 分发用：整本读物一个文件，双击就能看，连背景音乐一起带走。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const FR = path.join(ROOT, 'public/assets/frames')
const MU = path.join(ROOT, 'public/music')
const OUT = path.join(ROOT, 'dist/红楼梦第三回_视觉小说.html')

const acts = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/script.json'), 'utf8'))

let idx = 0
const lines = []
for (const a of acts) {
  for (const ln of a.lines) {
    lines.push({
      n: ln.n || '',
      g: ln.g || '',
      x: ln.x,
      a: a.n,
      t: a.t,
      m: a.m || '',
      i: idx++,
    })
  }
}

const frames = []
for (let k = 0; k < lines.length; k++) {
  const jpg = fs.readFileSync(path.join(FR, String(k).padStart(4, '0') + '.jpg'))
  frames.push('data:image/jpeg;base64,' + jpg.toString('base64'))
}

const music = {}
for (const id of ['main', 'warm', 'first', 'night']) {
  const p = path.join(MU, id + '.wav')
  if (fs.existsSync(p)) music[id] = 'data:audio/wav;base64,' + fs.readFileSync(p).toString('base64')
}

const HTML = String.raw`<!DOCTYPE html>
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
  #bgmbtn{position:absolute;right:1.1%;top:50%;z-index:10;display:flex;align-items:center;justify-content:center;
    width:1.9em;height:1.9em;border:1px solid rgba(120,100,80,.4);border-radius:50%;
    background:rgba(240,231,213,.55);color:#6b5741;font-size:.78em;line-height:1;cursor:pointer;
    transform:translateY(-50%);transition:opacity .2s,background .2s;font-family:inherit}
  #bgmbtn:hover{background:rgba(240,231,213,.9)}
  #bgmbtn.off{opacity:.4;text-decoration:line-through}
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
  <button id="bgmbtn" type="button" title="关闭背景音乐">♪</button>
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
const MU = __MUSIC__;

const stage = document.getElementById('stage');
const art = document.getElementById('art');
const ctx = art.getContext('2d', { alpha: false });
const elText = document.getElementById('text'), elNm = document.getElementById('nm'),
      elSub = document.getElementById('sub'), elTag = document.getElementById('tag'),
      elArrow = document.getElementById('arrow'), elAct = document.getElementById('act'),
      veil = document.getElementById('veil'), bgmBtn = document.getElementById('bgmbtn');

let cur = -1, typing = null, started = false;
const pool = new Map();

/* ---------- 背景音乐：两路交替，换幕交叉淡化，循环播放 ---------- */
const VOL = .32, FADE = 900;
let players = [], levels = new Map(), tweens = new Map(), active = -1, curMusic = '', muted = false, raf = 0;

function applyVol(){
  const master = muted ? 0 : VOL;
  for (const [el, lv] of levels) el.volume = Math.max(0, Math.min(1, lv * master));
}
function tick(){
  const now = performance.now();
  let running = false;
  for (const [el, tw] of tweens){
    const p = tw.dur <= 0 ? 1 : Math.min(1, (now - tw.at) / tw.dur);
    levels.set(el, tw.from + (tw.to - tw.from) * p);
    if (p >= 1) tweens.delete(el); else running = true;
  }
  applyVol();
  raf = running ? requestAnimationFrame(tick) : 0;
}
function ramp(el, to, dur){
  const from = levels.get(el) || 0;
  levels.set(el, from);
  tweens.set(el, { from, to, at: performance.now(), dur: dur === undefined ? FADE : dur });
  if (!raf) raf = requestAnimationFrame(tick);
}
function playMusic(id){
  if (!id || id === curMusic || !MU[id]) return;
  curMusic = id;
  if (!players.length){
    players = [new Audio(), new Audio()];
    players.forEach(el => { el.loop = true; el.preload = 'auto'; el.volume = 0; levels.set(el, 0); });
  }
  const idx = active === 0 ? 1 : 0;
  const el = players[idx];
  const prev = active >= 0 ? players[active] : null;
  tweens.delete(el);
  levels.set(el, 0);
  el.volume = 0;
  el.src = MU[id];
  el.currentTime = 0;
  el.play().catch(() => {});
  ramp(el, 1);
  if (prev && !prev.paused){
    ramp(prev, 0);
    setTimeout(() => { if (players[active] !== prev) prev.pause(); }, FADE + 80);
  }
  active = idx;
}
function nudgeMusic(){
  if (active < 0) return;
  const el = players[active];
  if (el && el.paused && el.src) el.play().catch(() => {});
}
bgmBtn.addEventListener('click', function(e){
  e.stopPropagation();
  muted = !muted;
  bgmBtn.classList.toggle('off', muted);
  bgmBtn.title = muted ? '打开背景音乐' : '关闭背景音乐';
  applyVol();
});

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
  playMusic(d.m);
  cur = k;
}

function next(){
  if (typing){ flush(L[cur].x); return; }
  nudgeMusic();
  if (!started){ started = true; veil.classList.add('gone'); show(0); return; }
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
</html>`

const html = HTML.replace('__FRAMES__', JSON.stringify(frames))
  .replace('__LINES__', JSON.stringify(lines))
  .replace('__MUSIC__', JSON.stringify(music))

fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, html, 'utf8')
console.log('ok', (fs.statSync(OUT).size / 1048576).toFixed(2), 'MB', lines.length, 'lines')
