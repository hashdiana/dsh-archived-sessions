/**
 * Pure display derivation for the archived-sessions settings section: fold the
 * registry-global archive set (host order) over the session list rows, and
 * bucket an age into a stable relative unit for localized rendering. All
 * functions are deterministic — the same inputs always produce the same rows.
 * @module dsh-archived-sessions/client/derive
 */
import type { SessionId, SessionListState, WorkspaceListState } from '@deepseek-ai/dsh-client-runtime/client';
/** One archived-session row as the settings section renders it. */
export interface ArchivedRow {
    id: SessionId;
    /** Human-facing label: durable title, project basename, then session id. */
    displayTitle: string;
    /** Display title of the workspace still accounting this session, when found. */
    workspaceTitle: string | undefined;
    /** Last activity timestamp from the session list row. */
    updatedAt: number;
    /** Whether the session currently runs. */
    running: boolean;
}
/**
 * Fold the archive set over the session list in archive order (the host's
 * durable order). Archived ids missing from the session list are skipped —
 * the list store carries every live row, so this only guards a raced unload.
 * @param workspaces - workspace list state carrying the archive set.
 * @param sessions - session list state carrying the row facts.
 * @returns renderable rows, one per archived session in archive order.
 */
export declare function deriveArchivedRows(workspaces: WorkspaceListState, sessions: SessionListState): ArchivedRow[];
/** A stable relative-age bucket for localized display. */
export type RelativeAge = {
    kind: 'justNow';
} | {
    kind: 'minute' | 'hour' | 'day' | 'month';
    n: number;
};
/**
 * Bucket an elapsed time into the coarsest display unit (clamped: a future
 * timestamp reads as "just now").
 * @param nowMs - reference instant.
 * @param thenMs - the timestamp being described.
 * @returns the unit bucket with its whole-unit count.
 */
export declare function relativeAge(nowMs: number, thenMs: number): RelativeAge;
//# sourceMappingURL=derive.d.ts.map