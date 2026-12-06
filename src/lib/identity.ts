/** 宿主身份仅供未来业务显式使用；当前阅读流程不依赖身份。 */
export type LessonStudent = Readonly<Record<string, unknown>> | null

let student: LessonStudent = null
let confirmed = false
let generation = 0
let snapshotKey: string | undefined
let pending: Promise<LessonStudent> | undefined
let controller: AbortController | undefined

function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`
  if (value !== null && typeof value === 'object') {
    const record = value as Record<string, unknown>
    return `{${Object.keys(record).sort().map((key) => `${JSON.stringify(key)}:${canonical(record[key])}`).join(',')}}`
  }
  return JSON.stringify(value) ?? 'null'
}

function parseStudent(value: unknown): LessonStudent {
  if (value === null) return null
  if (typeof value !== 'object' || Array.isArray(value)) throw new Error('身份响应格式无效')
  return value as Readonly<Record<string, unknown>>
}

function identityUrl(): URL {
  // HTML 文件按所在目录解析；无尾斜杠的课件挂载根按目录解析。
  const root = new URL(location.href)
  root.search = ''
  root.hash = ''
  if (/\/[^/]+\.html?$/i.test(root.pathname)) {
    root.pathname = root.pathname.slice(0, root.pathname.lastIndexOf('/') + 1)
  } else if (!root.pathname.endsWith('/')) {
    root.pathname += '/'
  }
  return new URL('_identity', root)
}

/** 仅在用户主动点击登录、切换或未来受保护操作时调用。 */
export function requestLessonLogin(): void {
  window.frameElement?.dispatchEvent(new CustomEvent('rdfz:lesson-identity'))
}

export function getLessonIdentity(): { confirmed: boolean; student: LessonStudent } {
  return { confirmed, student }
}

/** force=true 用于未来业务开始前重新确认身份；读取不会打开登录框。 */
export function readLessonIdentity(force = false): Promise<LessonStudent> {
  if (!force && pending) return pending
  if (!force && confirmed) return Promise.resolve(student)
  controller?.abort()
  const token = ++generation
  const abort = new AbortController()
  controller = abort
  confirmed = false
  student = null
  const task = (async () => {
    try {
      const response = await fetch(identityUrl(), {
        credentials: 'same-origin',
        cache: 'no-store',
        signal: abort.signal,
      })
      if (!response.ok) throw new Error(`身份读取失败：${response.status}`)
      const payload: unknown = await response.json()
      const value = payload !== null && typeof payload === 'object' && 'student' in payload
        ? (payload as { student: unknown }).student
        : payload
      const next = parseStudent(value)
      if (token !== generation) return student
      student = next
      confirmed = true
      return student
    } finally {
      if (token === generation) {
        pending = undefined
        controller = undefined
      }
    }
  })()
  pending = task
  return task
}

// 必须先监听，再发起初次异步读取。相同快照不会重新初始化页面。
window.addEventListener('message', (event: MessageEvent) => {
  if (event.source !== window.parent || event.origin !== location.origin) return
  const message: unknown = event.data
  if (!message || typeof message !== 'object' || !('type' in message)
    || message.type !== 'rdfz:lesson-identity-changed' || !('student' in message)) return
  let next: LessonStudent
  try {
    next = parseStudent(message.student)
  } catch {
    return
  }
  const key = canonical(next)
  if (snapshotKey === key) return
  snapshotKey = key
  ++generation
  controller?.abort()
  controller = undefined
  pending = undefined
  student = next
  confirmed = true
  // 当前没有个人业务数据。未来订阅此事件时应清理旧身份数据。
  window.dispatchEvent(new CustomEvent('rdfz:lesson-session-updated'))
})

declare global {
  interface Window {
    rdfzLessonIdentity: {
      requestLogin: typeof requestLessonLogin
      read: typeof readLessonIdentity
      get: typeof getLessonIdentity
    }
  }
}

window.rdfzLessonIdentity = {
  requestLogin: requestLessonLogin,
  read: readLessonIdentity,
  get: getLessonIdentity,
}

// 身份服务不可用时仍可匿名阅读；不触发登录、不阻塞 React 挂载。
void readLessonIdentity().catch(() => {})
