/**
 * 仅供未来服务端请求处理器导入；当前静态构建不引用、不发布此模块。
 * runtimeServices 必须来自当前有效请求，禁止缓存或用于响应结束后的任务。
 */
export async function completeLessonModel(runtimeServices, messages, options = {}) {
  const result = await runtimeServices.chatCompletion({
    messages,
    maxTokens: options.maxTokens,
    timeoutMs: options.timeoutMs,
    signal: options.signal,
  })
  return result.content
}
