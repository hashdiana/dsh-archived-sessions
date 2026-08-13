// @vitest-environment jsdom
/**
 * dsh-archived-sessions browser half on a real cordis Context with the real
 * SlotRegistry and LocaleRuntime (evaluated through the loader contract):
 * the plugin registers the archived-sessions settings section, and
 * registration rides the plugin fiber (HMR safety — dispose withdraws,
 * reload re-registers). The section component itself is mounted against fake
 * service faces to verify row rendering and the open-and-close click flow.
 */
import { Context } from '@deepseek-ai/cordis'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import type { ISessions, IWorkspaces, SessionId, SessionListState, SlotRegistry as SlotRegistryType, WorkspaceId, WorkspaceListState } from '@deepseek-ai/dsh-client-runtime/client'
import type { LocaleRuntime as LocaleRuntimeType } from '@deepseek-ai/dsh-client-locale/client'
import { resolveSlotLabel, type TranslateNS } from '@deepseek-ai/dsh-client-ui-slots'
import { ArchivedSessionsSection } from '../src/client/ArchivedSessionsSection.tsx'
import { apply, inject } from '../src/client/index.ts'
import { clientModule } from './loader-shim.ts'

afterEach(cleanup)

const s1 = 'session-1' as SessionId
const s2 = 'session-2' as SessionId
const w1 = 'workspace-1' as WorkspaceId

function workspacesState(): WorkspaceListState {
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
    archivedSessionIds: [s1, s2],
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

function snapshotStore<T>(state: T) {
  return { getSnapshot: () => state, subscribe: () => () => {} }
}

const fakeWorkspaces = { list: snapshotStore(workspacesState()) } as unknown as IWorkspaces
const fakeSessions = { list: snapshotStore(sessionsState()), open: vi.fn() } as unknown as ISessions

/** Boot the plugin over the real services; the section slot is declared up front. */
async function bench() {
  const runtime = clientModule('@deepseek-ai/dsh-client-runtime')
  const locale = clientModule('@deepseek-ai/dsh-client-locale')
  const SlotRegistry = runtime.SlotRegistry as typeof SlotRegistryType
  const LocaleRuntime = locale.LocaleRuntime as typeof LocaleRuntimeType

  const ctx = new Context()
  await ctx.plugin(SlotRegistry).await()
  ctx.slots.register({
    name: 'root',
    children: { 'settings.section': { kind: 'list', scope: 'root' } },
  } as never, (() => null) as never)
  ctx.provide('locale', new LocaleRuntime(ctx))
  ctx.provide('sessions', fakeSessions)
  ctx.provide('workspaces', fakeWorkspaces)
  const fiber = ctx.plugin({ inject: [...inject], apply })
  return {
    ctx,
    fiber,
    entry: () => ctx.slots.entries('settings.section')[0],
  }
}

describe('dsh-archived-sessions browser plugin', () => {
  it('registers the settings section with the documented id, order, and locale', async () => {
    const b = await bench()
    await b.fiber.await()

    expect(b.entry()?.options).toMatchObject({ id: 'archived-sessions', order: 100 })
    expect(b.entry()?.locale).toBe('archivedSessions')
  })

  it('resolves the nav label to localized copy', async () => {
    const b = await bench()
    await b.fiber.await()

    expect(resolveSlotLabel(b.entry()?.options.label)).toMatch(/已归档会话|Archived sessions/)
  })

  it('injects the sessions and workspaces service faces for the row list', async () => {
    const b = await bench()
    await b.fiber.await()

    const face = b.entry()?.inject?.()
    expect(face?.sessions).toBe(fakeSessions)
    expect(face?.workspaces).toBe(fakeWorkspaces)
  })

  it('registers its dictionary namespace on the locale service', async () => {
    const b = await bench()
    await b.fiber.await()

    const ctx = b.ctx as Context & { locale: LocaleRuntimeType }
    expect(ctx.locale.getLocale().revision).toBeGreaterThanOrEqual(1)
    expect(ctx.locale.bind('archivedSessions')('title')).toMatch(/已归档会话|Archived sessions/)
  })

  it('withdraws the registration when the plugin fiber is disposed', async () => {
    const b = await bench()
    await b.fiber.await()
    expect(b.ctx.slots.entries('settings.section')).toHaveLength(1)

    await b.fiber.dispose()

    expect(b.ctx.slots.entries('settings.section')).toHaveLength(0)
  })

  it('re-registers cleanly when the plugin is reloaded', async () => {
    const b = await bench()
    await b.fiber.await()
    await b.fiber.dispose()

    const reloaded = b.ctx.plugin({ inject: [...inject], apply })
    await reloaded.await()

    expect(b.ctx.slots.entries('settings.section')).toHaveLength(1)
    expect(b.entry()?.options).toMatchObject({ id: 'archived-sessions', order: 100 })
  })

  it('the node half applies without host-side behavior', async () => {
    const { apply: nodeApply } = await import('../src/index.ts')
    expect(() => { nodeApply() }).not.toThrow()
  })
})

describe('ArchivedSessionsSection component', () => {
  const t = ((key: string) => key) as unknown as TranslateNS<'archivedSessions'>

  function mountSection(overrides: Partial<{ open: ReturnType<typeof vi.fn>; archived: SessionId[] }> = {}) {
    const close = vi.fn()
    const open = overrides.open ?? vi.fn()
    const state = workspacesState()
    state.archivedSessionIds = overrides.archived ?? [s1, s2]
    const sessions = { list: snapshotStore(sessionsState()), open } as unknown as ISessions
    const workspaces = { list: snapshotStore(state) } as unknown as IWorkspaces
    render(<ArchivedSessionsSection close={close} t={t} sessions={sessions} workspaces={workspaces} />)
    return { close, open }
  }

  it('renders one row per archived session with workspace and running badge', () => {
    mountSection()
    expect(screen.getByText('First session')).toBeTruthy()
    expect(screen.getByText('Second session')).toBeTruthy()
    expect(screen.getAllByText('demo')).toHaveLength(2)
    expect(screen.getByText('row.running')).toBeTruthy()
  })

  it('opens the session and closes the settings panel on click', () => {
    const { close, open } = mountSection()
    fireEvent.click(screen.getByText('Second session'))
    expect(open).toHaveBeenCalledWith(s2)
    expect(close).toHaveBeenCalledTimes(1)
  })

  it('renders the empty state when nothing is archived', () => {
    mountSection({ archived: [] })
    expect(screen.getByText('empty')).toBeTruthy()
    expect(screen.queryByText('First session')).toBeNull()
  })
})
