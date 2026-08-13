/**
 * dsh-archived-sessions plugin, browser half: one entry into the
 * `settings.section` slot — a dedicated settings page listing the sessions of
 * the registry-global archive set, which the workspace browser hides from
 * every grouping surface. Clicking a row reopens the session and closes the
 * settings panel.
 * @module dsh-archived-sessions/client
 */

import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: pulls the ui-settings SlotMap merge (the settings.section entry).
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { en, NS, zh } from './locales.ts'
import { ArchivedSessionsSection } from './ArchivedSessionsSection.tsx'

/** Required services: session/workspace data, the slot registry, and copy. */
export const inject = ['sessions', 'workspaces', 'slots', 'locale']

/**
 * Client plugin body: register the archived-sessions settings section once
 * the section slot is declared (at runtime by ui-settings-general's General
 * entry).
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-archived-sessions: dictionaries')

  // The bound translate reads the active locale at call time, so the nav
  // label (resolved by the shell on each locale revision) always matches.
  const t = ctx.locale.bind(NS)

  ctx.slots.inject('settings.section', () =>
    ctx.slots.register({
      name: 'settings.section',
      id: 'archived-sessions',
      order: 100,
      label: () => t('nav'),
      locale: NS,
      inject: () => ({ sessions: ctx.sessions, workspaces: ctx.workspaces }),
    }, ArchivedSessionsSection),
  )
}
