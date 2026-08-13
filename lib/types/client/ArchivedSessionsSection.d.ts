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
import type { ISessions, IWorkspaces } from '@deepseek-ai/dsh-client-runtime/client';
import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots';
/** Component props: the section owner share plus the injected business face. */
export interface ArchivedSessionsSectionProps {
    /** Close the settings panel (shell-owned open state). */
    close: () => void;
    /** Locale seat of the declared `archivedSessions` namespace. */
    t: TranslateNS<'archivedSessions'>;
    /** The sessions service face (`ctx.sessions`), injected at registration. */
    sessions: ISessions;
    /** The workspaces service face (`ctx.workspaces`), injected at registration. */
    workspaces: IWorkspaces;
}
/**
 * Render the archived-sessions settings page.
 * @param props - owner share plus injected sessions/workspaces faces.
 * @returns the section element tree.
 */
export declare function ArchivedSessionsSection({ close, t, sessions, workspaces }: ArchivedSessionsSectionProps): import("react").JSX.Element;
//# sourceMappingURL=ArchivedSessionsSection.d.ts.map