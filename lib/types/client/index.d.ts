/**
 * dsh-archived-sessions plugin, browser half: one entry into the
 * `settings.section` slot — a dedicated settings page listing the sessions of
 * the registry-global archive set, which the workspace browser hides from
 * every grouping surface. Clicking a row reopens the session and closes the
 * settings panel.
 * @module dsh-archived-sessions/client
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
/** Required services: session/workspace data, the slot registry, and copy. */
export declare const inject: string[];
/**
 * Client plugin body: register the archived-sessions settings section once
 * the section slot is declared (at runtime by ui-settings-general's General
 * entry).
 * @param ctx - client root context.
 */
export declare function apply(ctx: ClientContext): void;
//# sourceMappingURL=index.d.ts.map