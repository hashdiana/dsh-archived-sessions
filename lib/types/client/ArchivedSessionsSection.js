import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * The archived-sessions settings section: registered into `settings.section`
 * as one nav entry. Lists every session in the registry-global archive set
 * (hidden from the sidebar tree by the workspace browser), with workspace,
 * last-activity time, and a running indicator; clicking a row reopens the
 * session and closes the settings panel. Data arrives through the register
 * inject face (the sessions/workspaces services) — the section owner passes
 * only `close`.
 * @module dsh-archived-sessions/client/ArchivedSessionsSection
 */
import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { deriveArchivedRows, relativeAge } from "./derive.js";
import css from './ArchivedSessionsSection.module.css';
/**
 * Subscribe a component to a snapshot store through React's external-store
 * contract (getSnapshot/subscribe are the framework's standard pair).
 * @param store - the observable source.
 * @returns the current snapshot, re-rendering on every publish.
 */
function useObservable(store) {
    const subscribe = useCallback((listener) => store.subscribe(listener), [store]);
    const getSnapshot = useCallback(() => store.getSnapshot(), [store]);
    return useSyncExternalStore(subscribe, getSnapshot);
}
/** Localize a relative-age bucket through the section's translate seat. */
function formatAge(t, age) {
    return age.kind === 'justNow' ? t('time.justNow') : t(`time.${age.kind}`, { n: age.n });
}
/**
 * Render the archived-sessions settings page.
 * @param props - owner share plus injected sessions/workspaces faces.
 * @returns the section element tree.
 */
export function ArchivedSessionsSection({ close, t, sessions, workspaces }) {
    const workspacesState = useObservable(workspaces.list);
    const sessionsState = useObservable(sessions.list);
    const rows = useMemo(() => deriveArchivedRows(workspacesState, sessionsState), [workspacesState, sessionsState]);
    const now = Date.now();
    return (_jsxs("div", { className: css.section, children: [_jsxs("div", { className: css.header, children: [_jsx("h2", { className: css.title, children: t('title') }), rows.length > 0 && _jsx("span", { className: css.count, children: t('count', { n: rows.length }) })] }), rows.length === 0 ? (_jsx("div", { className: css.empty, children: t('empty') })) : (_jsx("ul", { className: css.list, children: rows.map(row => (_jsx("li", { children: _jsxs("button", { type: "button", className: css.row, title: row.displayTitle, "aria-label": t('row.openAria', { title: row.displayTitle }), onClick: () => {
                            sessions.open(row.id);
                            close();
                        }, children: [_jsxs("span", { className: css.rowTitle, children: [_jsx("span", { className: css.dot, "data-running": row.running || undefined, "aria-hidden": "true" }), _jsx("span", { className: css.rowName, children: row.displayTitle }), row.running && _jsx("span", { className: css.runningBadge, children: t('row.running') })] }), _jsxs("span", { className: css.rowMeta, children: [row.workspaceTitle !== undefined && _jsx("span", { className: css.workspace, children: row.workspaceTitle }), _jsx("span", { className: css.time, children: formatAge(t, relativeAge(now, row.updatedAt)) })] })] }) }, row.id))) })), _jsx("p", { className: css.hint, children: t('hint') })] }));
}
//# sourceMappingURL=ArchivedSessionsSection.js.map