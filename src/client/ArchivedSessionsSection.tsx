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

import { useCallback, useMemo, useSyncExternalStore } from 'react'
import type { ISessions, IWorkspaces } from '@deepseek-ai/dsh-client-runtime/client'
import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots'
import { deriveArchivedRows, relativeAge, type RelativeAge } from './derive.ts'
import css from './ArchivedSessionsSection.module.css'

/** Component props: the section owner share plus the injected business face. */
export interface ArchivedSessionsSectionProps {
  /** Close the settings panel (shell-owned open state). */
  close: () => void
  /** Locale seat of the declared `archivedSessions` namespace. */
  t: TranslateNS<'archivedSessions'>
  /** The sessions service face (`ctx.sessions`), injected at registration. */
  sessions: ISessions
  /** The workspaces service face (`ctx.workspaces`), injected at registration. */
  workspaces: IWorkspaces
}

/** Structural observable face both snapshot stores satisfy. */
interface ObservableLike<T> {
  getSnapshot(): T
  subscribe(fn: () => void): () => void
}

/**
 * Subscribe a component to a snapshot store through React's external-store
 * contract (getSnapshot/subscribe are the framework's standard pair).
 * @param store - the observable source.
 * @returns the current snapshot, re-rendering on every publish.
 */
function useObservable<T>(store: ObservableLike<T>): T {
  const subscribe = useCallback((listener: () => void) => store.subscribe(listener), [store])
  const getSnapshot = useCallback(() => store.getSnapshot(), [store])
  return useSyncExternalStore(subscribe, getSnapshot)
}

/** Localize a relative-age bucket through the section's translate seat. */
function formatAge(t: TranslateNS<'archivedSessions'>, age: RelativeAge): string {
  return age.kind === 'justNow' ? t('time.justNow') : t(`time.${age.kind}`, { n: age.n })
}

/**
 * Render the archived-sessions settings page.
 * @param props - owner share plus injected sessions/workspaces faces.
 * @returns the section element tree.
 */
export function ArchivedSessionsSection({ close, t, sessions, workspaces }: ArchivedSessionsSectionProps) {
  const workspacesState = useObservable(workspaces.list)
  const sessionsState = useObservable(sessions.list)
  const rows = useMemo(() => deriveArchivedRows(workspacesState, sessionsState), [workspacesState, sessionsState])
  const now = Date.now()

  return (
    <div className={css.section}>
      <div className={css.header}>
        <h2 className={css.title}>{t('title')}</h2>
        {rows.length > 0 && <span className={css.count}>{t('count', { n: rows.length })}</span>}
      </div>

      {rows.length === 0 ? (
        <div className={css.empty}>{t('empty')}</div>
      ) : (
        <ul className={css.list}>
          {rows.map(row => (
            <li key={row.id}>
              <button
                type="button"
                className={css.row}
                title={row.displayTitle}
                aria-label={t('row.openAria', { title: row.displayTitle })}
                onClick={() => {
                  sessions.open(row.id)
                  close()
                }}
              >
                <span className={css.rowTitle}>
                  <span className={css.dot} data-running={row.running || undefined} aria-hidden="true" />
                  <span className={css.rowName}>{row.displayTitle}</span>
                  {row.running && <span className={css.runningBadge}>{t('row.running')}</span>}
                </span>
                <span className={css.rowMeta}>
                  {row.workspaceTitle !== undefined && <span className={css.workspace}>{row.workspaceTitle}</span>}
                  <span className={css.time}>{formatAge(t, relativeAge(now, row.updatedAt))}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className={css.hint}>{t('hint')}</p>
    </div>
  )
}
