/** 未来业务请求使用的服务端示例；当前静态阅读流程不导入或调用。 */
export async function completeLessonModel(runtimeServices, messages, options = {}) {
  const { maxTokens, timeoutMs, signal } = options
  const result = await runtimeServices.chatCompletion({
    messages,
    maxTokens,
    timeoutMs,
    signal,
  })
  return result.content
}
