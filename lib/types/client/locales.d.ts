/**
 * `archivedSessions` namespace dictionaries. The zh dictionary is the key-set
 * source of truth; `en` is checked complete against it at compile time.
 * @module dsh-archived-sessions/client/locales
 */
/** The dictionary namespace owned by this plugin. */
export declare const NS = "archivedSessions";
/** Simplified Chinese dictionary (the key-set source of truth). */
export declare const zh: {
    readonly nav: "已归档会话";
    readonly title: "已归档会话";
    readonly count: "{n} 个会话";
    readonly empty: "暂无已归档的会话";
    readonly hint: "归档的会话默认不在侧边栏显示，也无法被搜索到。当前版本暂不支持取消归档；点击条目即可重新打开会话。";
    readonly 'row.openAria': "打开会话 {title}";
    readonly 'row.running': "运行中";
    readonly 'time.justNow': "刚刚";
    readonly 'time.minute': "{n} 分钟前";
    readonly 'time.hour': "{n} 小时前";
    readonly 'time.day': "{n} 天前";
    readonly 'time.month': "{n} 个月前";
};
/** The archivedSessions namespace key union. */
export type ArchivedSessionsKey = keyof typeof zh;
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        /** This plugin's archived-sessions copy. */
        archivedSessions: ArchivedSessionsKey;
    }
}
/** English dictionary, checked complete against the zh key set. */
export declare const en: Record<ArchivedSessionsKey, string>;
//# sourceMappingURL=locales.d.ts.map