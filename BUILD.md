# BUILD.md · 开发、构建与调试环境

本文记录 `daguan-yuan2`（红楼梦第三回视觉小说）在这台 Windows 电脑上的开发环境、构建流程、调试方法和排障清单。照着做能从零把项目跑起来；换电脑时也可以把它当安装手册。

最后更新：2026-12-06

---

## 0. 这台机器

| 项目 | 实测值 |
| --- | --- |
| 操作系统 | Windows 10 专业版 10.0.19045 |
| CPU / 内存 | Intel Core i7-1260P / 31.7 GB |
| 磁盘 | 检查时 C: 剩余 42.6 GB，D: 剩余 97.2 GB |
| 项目位置 | `C:\Users\<用户名>\Documents\GitHub\daguan-yuan2` |
| Git | 2.56.0.windows.2（`C:\Program Files\Git\cmd`） |
| Node.js | v22.23.2（用户目录便携安装） |
| pnpm | 11.7.0（Corepack 管理，跟随 `packageManager` 字段） |
| Python | 3.12.10（用户目录安装）＋ 3.13.18（工具链自带） |
| Pillow | 13.0.0（两个 Python 都可用） |
| 浏览器 | Chrome 156 / Edge 158 |
| 编辑器 | VS Code（`%LOCALAPPDATA%\Programs\Microsoft VS Code`） |
| ffmpeg | 未安装（不影响运行，只影响把 WAV 转 MP3） |

项目本身是纯前端：React 19 + Vite 6 + TypeScript 5.8 + Tailwind 4；Python 只用于生成剧本和烘焙帧图。

---

## 1. 工具装在哪

### Node.js 与 pnpm

Node 没有装在 `C:\Program Files\nodejs`，而是便携版放在用户目录，避免管理员权限：

```
C:\Users\<用户名>\dev\nodejs\
├── node.exe          v22.23.2
├── npm.cmd
├── pnpm.cmd          Corepack 生成的 pnpm 11.7.0 垫片
├── corepack.cmd
└── ...
```

安装时做了三件事：

1. 下载 `node-v22.23.2-win-x64.zip` 并解压到上面这个目录；
2. 把 `C:\Users\<用户名>\dev\nodejs` 追加进**用户 PATH**；
3. 用 Corepack 启用并锁定 pnpm：

```powershell
& "$env:USERPROFILE\dev\nodejs\corepack.cmd" enable pnpm --install-directory "$env:USERPROFILE\dev\nodejs"
& "$env:USERPROFILE\dev\nodejs\corepack.cmd" prepare pnpm@11.7.0 --activate
```

> **重要**：PATH 修改只对**新开的终端**生效。装完请关掉所有 PowerShell / CMD / VS Code 终端再重开，否则还会提示 `node 不是内部或外部命令`。

### Python

```
C:\Users\<用户名>\AppData\Local\Programs\Python\Python312\python.exe   3.12.10
```

静默安装参数（当前用户安装，只写用户 PATH，不需要管理员）：

```powershell
.\python-3.12.10-amd64.exe /quiet InstallAllUsers=0 PrependPath=1 Include_pip=1 Include_launcher=0 Include_test=0
python -m pip install pillow
```

机器上另有一个 Python 3.13.18（随工具链安装，已注册为应用执行别名），也装了 Pillow 13.0.0。项目脚本统一用 `python`（`cmd` 下解析到 3.12.10，两个解释器都有 Pillow）。要确认当前用的是哪一个：

```powershell
python -c "import sys, PIL; print(sys.executable, PIL.__version__)"
```

> **注意**：新开的普通终端里 `python3` 可能落到 Windows 应用别名，`cmd` 会报 9009；本项目 `package.json` 已统一用 `python`，不要再改回 `python3`。

### 项目依赖

`node_modules` 已安装，约 88 MB；pnpm 全局缓存位于：

```
C:\Users\<用户名>\AppData\Local\pnpm\store\v11
```

重装依赖：

```powershell
cd C:\Users\<用户名>\Documents\GitHub\daguan-yuan2
pnpm install
```

`packageManager` 字段已锁 `pnpm@11.7.0`，Corepack 会自动用对应版本；`pnpm-lock.yaml` 在库，正常安装 85 个包、约 30 秒。

---

## 2. 第一次自检

新开一个 PowerShell 窗口：

```powershell
cd C:\Users\<用户名>\Documents\GitHub\daguan-yuan2

node -v          # v22.23.2
pnpm -v          # 11.7.0
git --version    # git version 2.56.0.windows.2
python -c "import PIL; print(PIL.__version__)"   # 13.0.0

(Get-ChildItem public\assets\frames -File).Count # 133
Test-Path public\music\main.wav                  # True
```

任何一条不对，先看第 9 节排障。

---

## 3. 跑起来

### 开发模式（改代码即时生效）

```powershell
pnpm dev
```

终端会打印：

```
VITE v6.x  ready in ...
➜  Local:   http://localhost:5173/
```

浏览器打开 `http://localhost:5173/`。Vite 默认只监听 localhost；如果 `127.0.0.1` 打不开而 `localhost` 可以，属于正常的 IPv4/IPv6 差异。需要强制指定地址时：

```powershell
pnpm dev -- --host 127.0.0.1 --port 5173
```

改 `src/` 下的 React/CSS 会热更新；改 `public/data/script.json` 需要刷新页面（剧本只在启动时 fetch 一次）。

### 构建网页版

```powershell
pnpm build
```

等价于 `tsc --noEmit && vite build`，产物在 `dist/`：

```
dist/index.html
dist/assets/index-*.js
dist/assets/index-*.css
dist/music/*.wav
```

`vite.config.ts` 里 `base: './'`，但构建产物仍是 ES Module，**不能直接双击 `dist/index.html`**，要用静态服务器：

```powershell
pnpm preview     # http://localhost:4173
```

### 打单文件版（双击即看）

```powershell
pnpm pack:single
pnpm quiz
```

产物：`dist\红楼梦第三回_视觉小说.html`，约 19.96 MB，内含 133 张帧图、4 条音轨和一套随堂小测。

顺序很重要：

1. `pnpm build` 会**清空整个 `dist/`**，把之前打好的单文件删掉；
2. `pnpm pack:single` 只读取 `public/`，不需要先 build，会重新生成单文件；
3. `pnpm quiz` 必须在上一步之后执行，把题库注入单文件。

所以两种常用顺序：

```powershell
# 只要单文件
pnpm pack:single
pnpm quiz

# 网页版 + 单文件都要
pnpm build
pnpm pack:single
pnpm quiz
```

---

## 4. 命令总表

| 命令 | 作用 | 依赖 | 产物 |
| --- | --- | --- | --- |
| `pnpm dev` | Vite 开发服务器，热更新 | Node | 内存中的开发站点 |
| `pnpm build` | 类型检查 + 构建网页版 | Node | `dist/index.html`、`dist/assets/` |
| `pnpm preview` | 预览构建后的网页版 | 先 build | `http://localhost:4173` |
| `pnpm pack:single` | 帧图 + 音乐内联成单文件 | Node | `dist/红楼梦第三回_视觉小说.html` |
| `pnpm quiz` | 给单文件注入随堂小测 | 先 pack:single | 覆盖同名单文件 |
| `pnpm script` | 由 `tools/make_script.py` 生成 `script.json` | Python | `public/data/script.json` |
| `pnpm bake` | 由底图 + 立绘烘焙 133 张帧图 | Python + Pillow | `public/assets/frames/*.jpg` |

---

## 5. 调试

### 5.1 VS Code 一键调试（推荐）

项目已带 `.vscode/` 配置：

- `launch.json`
  - **调试 React 版（Chrome）**：自动启动 `pnpm dev`，打开 `http://localhost:5173`
  - **调试 React 版（Edge）**：同上，用 Edge
  - **调试单文件版（本地 HTML）**：直接调试 `dist/红楼梦第三回_视觉小说.html`
- `tasks.json`：`dev`、`build`、`pack:single`、`quiz`、`bake` 五个任务
- `settings.json`：锁定工作区 TypeScript 5.8.3

用法：VS Code 打开项目文件夹 → 在 `src/views/ReaderView.tsx` 或 `src/lib/bgm.ts` 里打红点 → F5 → 选择对应配置。

如果 F5 卡在「正在启动任务 `dev`」，说明后台任务的就绪匹配没识别到，改成手动两步：

1. 终端里先跑 `pnpm dev`；
2. 等终端出现 `Local: http://localhost:5173/` 后，再按 F5（配置里的 `preLaunchTask` 可以临时删掉）。

### 5.2 React 版的控制台钩子

`ReaderView` 暴露了两个调试变量，浏览器 DevTools 控制台可直接用：

```js
__total        // 总句数，133
__goto(84)     // 跳到第 84 句（0 起），宝玉初见
__goto(0)      // 回第一句
```

配合截图核对画面、表情、亮暗最方便。注意 `__goto` 不会触发用户手势，音乐可能被浏览器拦下；点一下画面即可续播。

### 5.3 单文件版的控制台调试

打开 `dist\红楼梦第三回_视觉小说.html`，F12：

```js
L.length       // 133
show(84)       // 跳到第 84 句
cur            // 当前句序号
curMusic       // 当前曲目：main / warm / first / night
muted          // 是否静音
players        // 两路 Audio 对象
```

音乐相关变量都在单文件脚本顶层，控制台可直接读写。

### 5.4 音乐怎么调

| 标识 | 文件 | 幕 |
| --- | --- | --- |
| `main` | `public/music/main.wav`（A_主线） | 一、二、三、五、六、七 |
| `warm` | `public/music/warm.wav`（B_温情） | 四、八 |
| `first` | `public/music/first.wav`（C_初见） | 九、十 |
| `night` | `public/music/night.wav`（D_夜深） | 十一 |

- 改某幕配乐：改 `tools/make_script.py` 的 `'m'` 字段，跑 `pnpm script`；或直接改 `public/data/script.json`。
- 改音量 / 淡化时长：`src/lib/bgm.ts` 的 `VOLUME`、`FADE_MS`；单文件版同步改 `tools/build_single.mjs` 的 `VOL`、`FADE`。
- 静音按钮：右侧边缘的 `♪`，样式在 `src/index.css` 的 `.bgm`；单文件版同名 `#bgmbtn`。
- 浏览器禁止自动播放，音乐由「轻触开始」的第一次点击启动，这是预期行为，不是 bug。

### 5.5 随堂题的调试

题库和判分逻辑在 `tools/quiz/quiz.js`，注入脚本 `tools/quiz/apply.mjs`。锚点：

```js
ANCHORS = [
  { line: 56,  ids: ['q1'] },   // 第五幕末
  { line: 121, ids: ['q2'] },   // 第十幕末
  { line: 132, ids: ['q3', 'q4'] } // 结尾
]
```

存档键：`localStorage['hlm3.quiz.v1']`。清空重测：

```js
localStorage.removeItem('hlm3.quiz.v1')
```

改句数会平移所有句号，必须同步检查 `ANCHORS` 和 `tools/bake.py` 的 `SCHED`。

---

## 6. 资源与构建管线

```
assets/scenes/*.png        舞台底图（2047×1152）
assets/sprites/*.png       人物立绘（透明底，含表情变体）
        │  tools/bake.py（Python + Pillow）
        ▼
public/assets/frames/*.jpg 133 张逐句成品图
        │
public/data/script.json    台词、分幕、配乐标识（make_script.py 生成）
public/music/*.wav         发布用背景音乐
        │  tools/build_single.mjs
        ▼
dist/红楼梦第三回_视觉小说.html
        │  tools/quiz/apply.mjs
        ▼
带随堂题的最终单文件
```

关键约定：画面是**烘焙**出来的，不是运行时拼的。改画面改 `tools/bake.py` 后重跑 `pnpm bake`；改台词改 `tools/make_script.py` 后重跑 `pnpm script`。细节见 `docs/editing-guide.md`。

`music/` 是原始音频，`public/music/` 是发布副本；两边内容一样，只是文件名改成 `main/warm/first/night`，避免中文 URL 编码问题。

单文件版 20 MB 的主要体积来自 4 段未压缩 WAV（约 9.4 MB，base64 后约 12.5 MB）。要压缩需 ffmpeg，本机未装；安装后可：

```powershell
ffmpeg -i public/music/main.wav -codec:a libmp3lame -b:a 128k public/music/main.mp3
```

然后同步改 `src/lib/bgm.ts` 与 `tools/build_single.mjs` 的扩展名。

---

## 7. Git 与协作

```powershell
git status
git diff
git log --oneline -5
```

- `dist/`、`node_modules/` 已被 `.gitignore` 忽略，不要提交。
- `public/music/` 与 `music/` 约 18.7 MB，单文件最大 2.7 MB，普通 Git 可以承受；以后音频多了再考虑 Git LFS。
- `.vscode/` 是共享调试配置，建议入库。
- 提交前至少跑一次 `pnpm exec tsc --noEmit`；要出成品再跑 `pnpm pack:single && pnpm quiz`。

---

## 8. 环境重装（换电脑 / 系统重装）

按顺序执行即可复现当前环境。

### 8.1 Node + pnpm（免管理员）

```powershell
$dest = "$env:USERPROFILE\dev"
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$zip = "$env:TEMP\node-v22.23.2-win-x64.zip"
Invoke-WebRequest "https://nodejs.org/dist/v22.23.2/node-v22.23.2-win-x64.zip" -OutFile $zip

Expand-Archive $zip -DestinationPath "$env:TEMP\node-extract" -Force
Move-Item "$env:TEMP\node-extract\node-v22.23.2-win-x64" "$dest\nodejs"

# 追加到用户 PATH（只影响新终端）
$old = [Environment]::GetEnvironmentVariable('Path','User')
[Environment]::SetEnvironmentVariable('Path', $old.TrimEnd(';') + ';' + "$dest\nodejs", 'User')

# 新开终端后
corepack enable pnpm --install-directory "$env:USERPROFILE\dev\nodejs"
corepack prepare pnpm@11.7.0 --activate
pnpm -v
```

### 8.2 Python + Pillow

```powershell
$exe = "$env:TEMP\python-3.12.10-amd64.exe"
Invoke-WebRequest "https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe" -OutFile $exe
Start-Process $exe -ArgumentList "/quiet","InstallAllUsers=0","PrependPath=1","Include_pip=1","Include_launcher=0","Include_test=0" -Wait

python -m pip install pillow
python -c "import PIL; print(PIL.__version__)"
```

### 8.3 项目

```powershell
git clone <仓库地址> C:\Users\<用户名>\Documents\GitHub\daguan-yuan2
cd C:\Users\<用户名>\Documents\GitHub\daguan-yuan2
pnpm install
pnpm dev
```

---

## 9. 常见故障

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| `node : 无法将“node”项识别为...` | PATH 没生效 / 用了旧终端 | 关掉终端重开；确认用户 PATH 含 `...\dev\nodejs` |
| VS Code 终端里 `pnpm` 找不到，但系统终端正常 | VS Code 进程启动早于 PATH 修改，继承了旧环境 | **完全退出 VS Code 再重开**（只重开终端不够）；`.vscode/settings.json` 已注入 PATH 兜底 |
| `pnpm : 无法加载文件 ...pnpm.ps1，因为在此系统上禁止运行脚本` | PowerShell 执行策略 | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`，或改用 `pnpm.cmd` |
| `pnpm` 版本不对 | Corepack 未启用 | `corepack enable pnpm --install-directory ...`，`corepack prepare pnpm@11.7.0 --activate` |
| `127.0.0.1` 连接被拒绝，`localhost` 正常 | Vite 只监听了 IPv6/本地回环名 | 用 `localhost`，或 `pnpm dev -- --host 127.0.0.1` |
| 5173 端口被占用 | 旧 dev 进程没退 | 换端口 `pnpm dev -- --port 5174`，或结束旧 node 进程 |
| 页面提示「请先运行 pnpm bake 生成帧图」 | `public/assets/frames` 为空 | 跑 `pnpm bake`；确认帧图数量 133 |
| 改了台词不生效 | 只改了 `make_script.py` 没重跑 | `pnpm script` 后再刷新 |
| 单文件没声音 | 没点「轻触开始」/ 静音 / 系统音量 | 点画面启动；点右侧 ♪ 取消静音；查系统输出设备 |
| 单文件忽然消失 | 跑了 `pnpm build`，dist 被清空 | 重新 `pnpm pack:single && pnpm quiz` |
| `pnpm install` 很慢或超时 | npm 官方源网络问题 | `pnpm config set registry https://registry.npmmirror.com` 后重试 |
| 中文输出乱码 | 终端编码不是 UTF-8 | PowerShell 7 默认 UTF-8；CMD 可先 `chcp 65001` |
| 首次 `pnpm dev` 弹防火墙 | Windows 允许应用联网 | 勾选「专用网络」允许即可，Vite 只监听本机 |

---

## 10. 目录速查

```
daguan-yuan2/
├── BUILD.md                  本文
├── README.md                 项目说明
├── package.json              scripts 与依赖
├── vite.config.ts            base './'、React、Tailwind
├── .vscode/                  调试与任务配置
├── public/
│   ├── assets/frames/        133 张逐句帧图（烘焙产物）
│   ├── data/script.json      台词 / 分幕 / 配乐标识
│   └── music/                发布用 4 段 WAV
├── src/
│   ├── App.tsx               入口：加载剧本 → 缩放 → 阅读器
│   ├── views/ReaderView.tsx  翻页、台词、音乐开关
│   ├── lib/bgm.ts             双路音频交叉淡化
│   ├── lib/script.ts          script.json → 句子列表
│   └── index.css             舞台、对话框、♪ 按钮
├── assets/                   源素材（底图、立绘）
├── music/                    原始音频
├── tools/
│   ├── make_script.py        生成 script.json
│   ├── bake.py               烘焙帧图
│   ├── build_single.mjs      单文件打包（Node）
│   └── quiz/                 随堂题注入
└── dist/                     构建产物（git 忽略）
```

---

## 11. 最小验收清单

交付或改完代码后，按这个顺序过一遍：

```powershell
pnpm exec tsc --noEmit          # 类型检查
pnpm build                      # 网页版能构建
pnpm pack:single                # 单文件能生成
pnpm quiz                       # 题库能注入

# 产物核对
(Get-ChildItem public\assets\frames -File).Count   # 133
(Get-Item dist\红楼梦第三回_视觉小说.html).Length    # 约 20 MB
```

浏览器里再确认四件事：

1. 「轻触开始」能进入第一句；
2. 第一、四、九、十一幕分别响起 `main / warm / first / night`；
3. 右侧 ♪ 能静音、恢复；
4. 第五幕末、第十幕末、结尾能弹出随堂题。

---

## 12. 本次安装记录

| 动作 | 结果 |
| --- | --- |
| Node.js 22.23.2 便携安装 | `C:\Users\<用户名>\dev\nodejs`，已写入用户 PATH |
| pnpm 11.7.0 | Corepack 激活，`pnpm -v` = 11.7.0 |
| Python 3.12.10 | 当前用户安装，pip 25.0.1 |
| Pillow 13.0.0 | 安装成功，`python -c "import PIL"` 通过 |
| 项目依赖 | `pnpm install` 85 个包，node_modules 约 88 MB |
| 类型检查 | `tsc --noEmit` 通过 |
| 构建 | Vite 6.4.6，网页版构建通过 |
| 单文件 | 19.96 MB，133 帧 + 4 音轨 + 随堂题 |
| 调试配置 | `.vscode/launch.json`、`tasks.json`、`settings.json` 已加入 |
