/**
 * `archivedSessions` namespace dictionaries. The zh dictionary is the key-set
 * source of truth; `en` is checked complete against it at compile time.
 * @module dsh-archived-sessions/client/locales
 */

/** The dictionary namespace owned by this plugin. */
export const NS = 'archivedSessions'

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'nav': '已归档会话',
  'title': '已归档会话',
  'count': '{n} 个会话',
  'empty': '暂无已归档的会话',
  'hint': '归档的会话默认不在侧边栏显示，也无法被搜索到。当前版本暂不支持取消归档；点击条目即可重新打开会话。',
  'row.openAria': '打开会话 {title}',
  'row.running': '运行中',
  'time.justNow': '刚刚',
  'time.minute': '{n} 分钟前',
  'time.hour': '{n} 小时前',
  'time.day': '{n} 天前',
  'time.month': '{n} 个月前',
} as const

/** The archivedSessions namespace key union. */
export type ArchivedSessionsKey = keyof typeof zh

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** This plugin's archived-sessions copy. */
    archivedSessions: ArchivedSessionsKey
  }
}

/** English dictionary, checked complete against the zh key set. */
export const en: Record<ArchivedSessionsKey, string> = {
  'nav': 'Archived sessions',
  'title': 'Archived sessions',
  'count': '{n} sessions',
  'empty': 'No archived sessions yet',
  'hint': 'Archived sessions are hidden from the sidebar and search. This version does not support unarchiving yet; click an entry to reopen the session.',
  'row.openAria': 'Open session {title}',
  'row.running': 'Running',
  'time.justNow': 'just now',
  'time.minute': '{n} min ago',
  'time.hour': '{n} hr ago',
  'time.day': '{n} d ago',
  'time.month': '{n} mo ago',
}
