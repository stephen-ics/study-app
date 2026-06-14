import { workspaceData } from '../fixtures/appData'
import type {
  FocusEntry,
  FocusStats,
  LiveBackground,
  Preference,
  Space,
  Tag,
  UserProfile,
  WorkspaceData,
} from '../types/models'

async function safeJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(path)

    if (!response.ok) {
      return fallback
    }

    return (await response.json()) as T
  } catch {
    return fallback
  }
}

export async function loadWorkspaceData(): Promise<WorkspaceData> {
  const [user, stats, tags, focusEntries, preference, space, liveBackground] =
    await Promise.all([
      safeJson<UserProfile>('/dev/User?owner=user_1', workspaceData.user),
      safeJson<FocusStats>('/dev/Stats?owner=user_1', workspaceData.stats),
      safeJson<Tag[]>('/dev/Tag?owner=user_1', workspaceData.tags),
      safeJson<FocusEntry[]>(
        '/dev/FocusEntry?owner=user_1&startDate=2026-06-06&endDate=2026-06-06',
        workspaceData.focusEntries,
      ),
      safeJson<Preference>('/dev/Pref?owner=user_1', workspaceData.preference),
      safeJson<Space>('/dev/Space?owner=user_1&uid=space_1&n=1', workspaceData.space),
      safeJson<LiveBackground>(
        '/dev/LiveBg?owner=user_1&n=1',
        workspaceData.liveBackground,
      ),
    ])

  return {
    user,
    stats,
    tags,
    focusEntries,
    preference,
    space,
    liveBackground,
    spotifyTrack: workspaceData.spotifyTrack,
    themes: workspaceData.themes,
    ambienceChannels: workspaceData.ambienceChannels,
    musicTracks: workspaceData.musicTracks,
    todoItems: workspaceData.todoItems,
    journalEntries: workspaceData.journalEntries,
    toasts: workspaceData.toasts,
  }
}
