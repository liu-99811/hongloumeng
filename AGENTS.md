<!-- RDFZ lesson integration -->
# 课件接入说明

本次采用 standalone 静态构建，未启用平台登录和班级数据功能。真实入口为 index.html → src/main.tsx → src/App.tsx → ReaderView。现有流程仅加载剧本、读取预烘焙帧图及逐句阅读，不依赖账号、业务后端或模型。

## 构建与发布

沿用 package.json 的 build：先执行 TypeScript 无输出检查，再由 Vite 构建到 dist。未更改依赖或锁文件。仓库没有提交可直接发布的 HTML 成品；pack:single 是可选生成工具，不作为本次构建入口。

vite.config.ts 从平台提供的 NEXT_PUBLIC_BASE_PATH 读取构建基址并补齐目录尾斜杠；未提供时使用站点根。现有 loadScript 与 frameUrls 均使用 Vite BASE_URL，因此脚本、样式、剧本和动态帧图均落在课件挂载路径。public/data/script.json 与 public/assets/frames 在构建时原样复制。发布 dist 的内容，不发布源素材、工具或开发说明。

首页没有其他页面链接、路由跳转或返回首页链路。阅读器的翻页属于页内交互，保留原启动顺序、键盘和点击事件，不增加身份等待。

## 存储与身份

当前入口不读写个人数据，也不使用浏览器持久化。tools/quiz 中的本机存档工具未被实际入口引用，本次不启用、不改造其存储能力。未来若增加身份业务，应另行接入宿主身份并由服务端逐请求校验权限，不能将浏览器传入身份作为授权依据。

## 预留模型函数

server/platform-model.mjs 导出 completeLessonModel(runtimeServices, messages, options)，返回平台非流式结果的 content。当前流程不调用；该文件位于 public 和前端入口之外，不向浏览器打包或发布。

未来启用模型业务时，必须改为具有服务端桥接的发布配方，将官方 SDK 打入服务入口或复制到入口可解析的发布位置，并在 startLessonApplication 的当前请求内调用，例如：

```js
const content = await completeLessonModel(
  runtimeServices,
  [{ role: 'user', content: '请解释这段原文。' }],
  { maxTokens: 800, signal: request.signal },
)
return Response.json({ content })
```

上述 runtimeServices 与 request 必须来自同一个有效业务请求，不缓存给响应结束后的任务。当前静态配方不需要 SDK，也不新增服务或模型界面。

## 核对范围

已只读检查 HTML、构建配置、前端入口、阅读器、动态资源读取和导航调用点。现有帧图编号覆盖 0000 至 0132。未运行仓库脚本、安装依赖、执行构建或进行浏览器测试。
