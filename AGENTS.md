<!-- RDFZ lesson integration -->
# 本仓库接入说明

本候选保留 shared 模式，使用静态前端构建，schoolData=true、bridge=false、useRuntime=false。现有 index.html 引用 src/main.tsx，不能作为免构建成品发布；仓库未提交 README 所述的单文件 HTML。package.json 中 build 先进行 TypeScript 检查，再调用 Vite，输出 dist。无需执行帧图烘焙、剧本生成、单文件打包或小测注入。依赖声明与锁文件保持原样。

Vite 从平台提供的 NEXT_PUBLIC_BASE_PATH 读取挂载基址并补齐目录尾斜杠。现有 script.ts、frames.ts、bgm.ts 均通过 BASE_URL 加载资源，构建后脚本、样式、剧本、133 张帧图和四段音乐位于课件挂载路径下，无尾斜杠入口不会把资源解析到上级目录。public 中资源由 Vite 原样复制。根目录源素材、工具与说明不作为独立公共目录发布。

当前教学入口为 index.html → src/main.tsx → App → ReaderView。阅读器在同一页面内翻句、切幕和控制音乐，没有开放子页、返回首页链接、路由或教师页面。普通与教师挂载入口均无需页面间跳转；新增身份 URL 按当前实际文档目录解析，保留教师前缀。

## 身份预留入口

当前源码无账号、学生身份数据读写、教师提交或模型调用。匿名开始阅读、键盘翻页和音乐控制保持原有行为，不新增登录按钮。tools/quiz 中的本机小测记录属于独立单文件生成流程，不属于当前 Vite 教学入口；保留其原有本机存储，不宣称已同步平台。

src/lib/identity.ts 随真实 main.tsx 入口发布。它先安装经来源及同源核验的消息监听，再异步读取当前挂载根下的 _identity。身份读取失败不阻塞页面。宿主快照按字段值去重；身份切换或退出会取消旧请求，丢弃迟到响应，不刷新 iframe，不主动打开登录框。

未来显式登录操作可在用户点击处理器中调用 window.rdfzLessonIdentity.requestLogin()，或从 src/lib/identity.ts 导入 requestLessonLogin。该函数只派发契约规定的宿主主动登录事件；不要在初始化、身份读取、快照处理或本机记录保存时调用。

使用 window.rdfzLessonIdentity.get() 读取 {confirmed, student}；使用 await window.rdfzLessonIdentity.read(true) 重新确认身份。收到 rdfz:lesson-session-updated 时，未来个人业务应清理旧学生数据并重新读取自己的服务端会话。身份未知或为空时，仅在原本需要身份的操作中请求登录并停止本次操作，用户确认后自行重试；不要自动重新提交。当前没有受保护数据，因此不新增存储或结果界面。

未来新增按身份提交、附件或教师业务时，必须建立服务端桥接，每次从 startLessonApplication 注入的 context.student、context.teacher 校验权限，使用 context.dataScope.dataRoot 存储；浏览器身份快照不能代替服务端授权。不要按姓名或邮箱认领历史账号。

## 模型预留入口

integration/model-example.mjs 的 completeLessonModel(runtimeServices, messages, options) 封装平台 chatCompletion，并返回 result.content。它是独立服务端示例，不被浏览器导入、不进入当前 dist，也不会创建模型请求。

未来启用服务端业务时，在当前有效请求处理器内调用，例如：const content = await completeLessonModel(runtimeServices, [{role: 'user', content: '解释这句原文'}], {signal: request.signal})。图像消息使用契约规定的 {type: 'image', image: {data, mimeType}}，不配置供应商密钥或 temperature。届时须切换为 service 配方并启用 bridge/useRuntime，将官方 rdfz-runtime/server.cjs 打入服务入口或复制到入口目录内的实际导入位置；示例本身不启动服务。

## 核对范围

本轮仅通过源码检查 package.json、Vite 配置、HTML 与 React 启动链、全部前端资源读取、阅读事件、导航及工具中的本机记录。未执行仓库脚本、安装依赖、类型检查、构建或浏览器测试。候选仍需由平台执行实际构建和访问验证。
