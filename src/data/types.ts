/** 剧本数据结构：与 public/data/script.json 一一对应（由 tools/make_script.py 生成） */

/** 单句：x 台词 / n 说话人 / g 身份小字（如「外祖母」） */
export interface RawLine {
  x: string
  n?: string
  g?: string
  /** 该句的舞台配置覆盖（站位、缩放），烘焙时使用，前端不使用 */
  cfg?: Record<string, unknown>
}

/** 单幕：含底图标识与幕名 */
export interface RawAct {
  /** 幕序数字，如「一」 */
  n: string
  /** 幕名，如「舟中送别」 */
  t: string
  /** 底图标识 */
  bg: string
  /** 背景音乐标识（main / warm / first / night），空则不播 */
  m?: string
  lines: RawLine[]
}

/** 拍平后的一句，供阅读器按序翻页 */
export interface Line {
  /** 全局序号 */
  i: number
  /** 台词 */
  x: string
  /** 说话人（旁白为空） */
  n: string
  /** 身份小字 */
  g: string
  /** 幕序数字 */
  a: string
  /** 幕名 */
  t: string
  /** 背景音乐标识 */
  m: string
}
