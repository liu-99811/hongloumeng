# 红楼梦 · 第三回「林黛玉进贾府」— 网页视觉小说

133 句 AVG 式阅读页：每句预先烘焙成一整张画面（底图 + 立绘，说话者亮、其余暗、表情都已合进图里），
网页只负责翻页，台词由 HTML 叠在底部宣纸对话框上。

- 在线版：`pnpm dev` / `pnpm build`
- 单文件版：`pnpm pack:single` → `dist/红楼梦第三回_视觉小说.html`（双击即看，不依赖服务器）

## 目录

```
package.json / pnpm-lock.yaml / pnpm-workspace.yaml   工程与依赖
index.html                                            入口
vite.config.ts                                        Vite + React + Tailwind
public/
  assets/frames/                                      133 张逐句成品图（构建产物，可重新烘焙）
  data/script.json                                    全文与分幕台词（由 tools/make_script.py 生成）
  music/                                              发布用背景音乐 main/warm/first/night.wav
music/                                                原始音频（A_主线 / B_温情 / C_初见 / D_夜深）
src/
  App.tsx                                             统一入口：加载剧本 → 舞台缩放 → 交给阅读器
  views/ReaderView.tsx                                阅读器：canvas 画整句图 + 叠台词 + 翻页
  data/types.ts                                       剧本类型
  lib/script.ts                                       读 script.json 并拍平成句子列表
  lib/bgm.ts                                          背景音乐：按幕切换、交叉淡化、循环、静音
  lib/frames.ts                                       帧图地址表
  lib/fitFont.ts                                      台词字号自适应
  lib/useStageSize.ts                                 2047×1152 舞台等比缩放
  index.css                                           Tailwind 入口 + 舞台/对话框样式
tools/
  make_script.py                                      剧本源 → public/data/script.json
  bake.py                                             底图 + 立绘 → public/assets/frames
  build_single.mjs                                    帧图与音频内联 → dist/单文件版（Node）
  quiz/apply.mjs                                      把随堂小测注入单文件成品（Node）
assets/                                              源素材（烘焙用，不打进前端包）
  scenes/                                             舞台底图 2047×1152
  sprites/                                            人物立绘透明底 PNG，含表情变体
docs/editing-guide.md                                 改台词、改表情、改站位怎么下手
（dist/ 构建产物，不入库）
```

## 开发

本机环境怎么装、怎么调、出问题怎么查，见 **`BUILD.md`**。

```bash
pnpm install
pnpm dev            # 本地预览
pnpm build          # 构建到 dist/（Vite 产物，需静态服务器）
pnpm pack:single    # 额外产出一个自包含单文件 HTML（帧图 + 背景音乐都内联）
pnpm quiz           # 给单文件成品注入随堂小测
```

烘焙依赖 Python 3 + Pillow（单文件打包只需 Node）：

```bash
pip install pillow
pnpm script    # 改完剧本源后重新生成 script.json
pnpm bake      # 重新烘焙 133 张帧图
```

## 实现要点

1. **逐句烘焙，而不是运行时叠图**。早期用 CSS 实时叠底图与立绘，出现过背景裂图、换图空白几秒、
   整屏发绿；改成每句输出一张成品图后，阅读器用 canvas 单层 `drawImage` 绘制，
   一次绘制即原子完成，没有中间态可看。
2. **情绪粘滞**。`tools/bake.py` 每幕维护 `emo_state`：人物一旦定了表情，本幕内所有镜头
   （包括闭口当听者的镜头）都沿用，直到 `SCHED` 显式改口。这样不会出现「上一秒痛哭、下一秒微笑」。
3. **立绘尺寸统一**。新表情统一走「抠图 → 裁 alpha bbox → 按头部宽度对齐原立绘」，
   换表情不改变人物大小。
4. **台词字号自适应**。`fitFont` 按 4% 步长缩字号，直到整句落在对话框内。
5. **背景音乐按幕走**。`script.json` 每幕带 `m`（main / warm / first / night），
   阅读器用两路音频交叉淡化换曲，单曲循环；右侧边缘一个小 ♪ 按钮控制静音。
   首次播放由「轻触开始」的点击触发，避免浏览器自动播放拦截。

## 台词与原著

台词逐字取自《红楼梦》第三回；宝玉出场顺序（见贾母 → 回房见王夫人 → 换家常服 → 才见黛玉）、
黛玉哭的缘由（摔玉）、袭人劝并要给她看玉，均按原著。长段人物穿戴描写已压缩，三春那段
「三人皆是一样的妆饰」白描保留。

## 已知取舍

- 只演黛玉这条主线，第三回开头贾雨村复职一条线未收。
- 「婆子」「丫鬟」两句为补白，原著此处只通报「林姑娘到了」。
- 配音未做：分角色音色、古白话多音字、单文件体积都会受影响，留待后续。
