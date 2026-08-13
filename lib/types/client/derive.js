/**
 * Pure display derivation for the archived-sessions settings section: fold the
 * registry-global archive set (host order) over the session list rows, and
 * bucket an age into a stable relative unit for localized rendering. All
 * functions are deterministic — the same inputs always produce the same rows.
 * @module dsh-archived-sessions/client/derive
 */
/**
 * Fold the archive set over the session list in archive order (the host's
 * durable order). Archived ids missing from the session list are skipped —
 * the list store carries every live row, so this only guards a raced unload.
 * @param workspaces - workspace list state carrying the archive set.
 * @param sessions - session list state carrying the row facts.
 * @returns renderable rows, one per archived session in archive order.
 */
export function deriveArchivedRows(workspaces, sessions) {
    const rows = [];
    for (const id of workspaces.archivedSessionIds) {
        const summary = sessions.byId[id];
        if (summary === undefined)
            continue;
        rows.push({
            id,
            displayTitle: summary.displayTitle,
            workspaceTitle: workspaces.items.find(workspace => workspace.sessionIds.includes(id))?.title,
            updatedAt: summary.updatedAt,
            running: summary.running,
        });
    }
    return rows;
}
/**
 * Bucket an elapsed time into the coarsest display unit (clamped: a future
 * timestamp reads as "just now").
 * @param nowMs - reference instant.
 * @param thenMs - the timestamp being described.
 * @returns the unit bucket with its whole-unit count.
 */
export function relativeAge(nowMs, thenMs) {
    const delta = Math.max(0, nowMs - thenMs);
    const minutes = Math.floor(delta / 60000);
    if (minutes < 1)
        return { kind: 'justNow' };
    if (minutes < 60)
        return { kind: 'minute', n: minutes };
    const hours = Math.floor(minutes / 60);
    if (hours < 24)
        return { kind: 'hour', n: hours };
    const days = Math.floor(hours / 24);
    if (days < 30)
        return { kind: 'day', n: days };
    return { kind: 'month', n: Math.floor(days / 30) };
}
//# sourceMappingURL=derive.js.map