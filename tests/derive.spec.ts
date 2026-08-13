/**
 * Pure display derivation: archive-set folding over the session list and the
 * relative-age buckets. Both must be deterministic — the same inputs always
 * produce the same rows and buckets.
 */
import { describe, expect, it } from 'vitest'
import type { SessionId, SessionListState, WorkspaceId, WorkspaceListState } from '@deepseek-ai/dsh-client-runtime/client'
import { deriveArchivedRows, relativeAge } from '../src/client/derive.ts'

const s1 = 'session-1' as SessionId
const s2 = 'session-2' as SessionId
const w1 = 'workspace-1' as WorkspaceId

function workspacesState(archived: readonly SessionId[]): WorkspaceListState {
  return {
    items: [
      {
        workspaceId: w1,
        path: 'C:/projects/demo',
        title: 'demo',
        sessionIds: [s1, s2],
        createdAt: '2025-01-01T00:00:00.000Z',
        updatedAt: '2025-01-02T00:00:00.000Z',
      },
    ],
    archivedSessionIds: [...archived],
    state: 'idle',
    phase: 'idle',
    error: null,
    baselinesReady: true,
    recentWorkspaceId: undefined,
  }
}

function sessionsState(): SessionListState {
  return {
    ids: [s1, s2],
    byId: {
      [s1]: { id: s1, displayTitle: 'First session', updatedAt: 1000, running: false, blank: false },
      [s2]: { id: s2, displayTitle: 'Second session', updatedAt: 2000, running: true, blank: false },
    },
    current: undefined,
    phase: 'ready',
    subagentsByParent: {},
    jobsBySession: {},
    currentAddress: undefined,
  }
}

describe('deriveArchivedRows', () => {
  it('folds every archived id over the session list in archive order', () => {
    const rows = deriveArchivedRows(workspacesState([s2, s1]), sessionsState())
    expect(rows).toEqual([
      { id: s2, displayTitle: 'Second session', workspaceTitle: 'demo', updatedAt: 2000, running: true },
      { id: s1, displayTitle: 'First session', workspaceTitle: 'demo', updatedAt: 1000, running: false },
    ])
  })

  it('skips archived ids missing from the session list', () => {
    const rows = deriveArchivedRows(workspacesState([s1, 'ghost' as SessionId]), sessionsState())
    expect(rows).toHaveLength(1)
    expect(rows[0]?.id).toBe(s1)
  })

  it('leaves workspaceTitle undefined when no workspace accounts the session', () => {
    const state = workspacesState([s1])
    state.items[0]!.sessionIds = [s2]
    expect(deriveArchivedRows(state, sessionsState())[0]?.workspaceTitle).toBeUndefined()
  })

  it('returns no rows for an empty archive set', () => {
    expect(deriveArchivedRows(workspacesState([]), sessionsState())).toEqual([])
  })
})

describe('relativeAge', () => {
  const minute = 60000
  const hour = 60 * minute
  const day = 24 * hour

  it('reads sub-minute deltas as just now', () => {
    expect(relativeAge(1000, 500)).toEqual({ kind: 'justNow' })
    expect(relativeAge(0, 0)).toEqual({ kind: 'justNow' })
  })

  it('clamps future timestamps to just now', () => {
    expect(relativeAge(1000, 2000)).toEqual({ kind: 'justNow' })
  })

  it('buckets minutes, hours, days, and months at whole units', () => {
    expect(relativeAge(0, -45 * minute)).toEqual({ kind: 'minute', n: 45 })
    expect(relativeAge(0, -3 * hour)).toEqual({ kind: 'hour', n: 3 })
    expect(relativeAge(0, -5 * day)).toEqual({ kind: 'day', n: 5 })
    expect(relativeAge(0, -45 * day)).toEqual({ kind: 'month', n: 1 })
    expect(relativeAge(0, -400 * day)).toEqual({ kind: 'month', n: 13 })
  })

  it('is deterministic', () => {
    const a = relativeAge(100000, 42)
    expect(a).toEqual(relativeAge(100000, 42))
  })
})
