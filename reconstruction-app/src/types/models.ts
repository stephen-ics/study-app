export type DockPanel =
  | 'theme'
  | 'ambience'
  | 'music'
  | 'pomo'
  | 'focus'
  | 'todo'
  | 'stats'
  | 'journal'

export type TimerMode = 'focus' | 'shortBreak' | 'longBreak'

export type ThemeMode = 'static' | 'live'

export type AmbienceAnimation = 'rain' | 'snow' | 'none'

export type FocusStatus = 'planned' | 'active' | 'complete'

export interface TimerSettings {
  focusMinutes: number
  shortBreakMinutes: number
  longBreakMinutes: number
  rounds: number
}

export interface UserProfile {
  id: string
  displayName: string
  greeting: string
  version: string
  planLabel: string
}

export interface FocusEntry {
  id: string
  title: string
  tag: string
  durationMinutes: number
  status: FocusStatus
  createdAt: string
  notes?: string
}

export interface FocusStats {
  minutesToday: number
  sessionsToday: number
  streakDays: number
  weeklyGoalMinutes: number
  completionRate: number
}

export interface Tag {
  id: string
  label: string
  color: string
}

export interface Preference {
  activePanel: DockPanel
  ambience: 'rain' | 'birds' | 'campfire' | 'cafe' | 'none'
  ambienceAnimation: AmbienceAnimation
  showGreeting: boolean
  themeMode: ThemeMode
  timerSettings: TimerSettings
}

export interface Space {
  id: string
  name: string
  liveBackgroundId: string
  lastOpenedAt: string
}

export interface LiveBackground {
  id: string
  name: string
  imageUrl: string
  palette: string[]
}

export interface SpotifyTrack {
  title: string
  artist: string
  coverUrl: string
  durationLabel: string
}

export interface ThemeOption {
  id: string
  name: string
  imageUrl: string
  backgroundUrl?: string
  accent: string
  byline?: string
  category: string
  kind: string
  mode: ThemeMode
  videoId?: string
}

export interface AmbienceChannel {
  id: string
  label: string
  volume: number
  enabled: boolean
  audioUrl?: string
}

export interface MusicTrack {
  id: string
  title: string
  artist: string
  coverUrl: string
  durationLabel: string
}

export interface TodoItem {
  id: string
  title: string
  done: boolean
  archived?: boolean
}

export interface JournalEntry {
  id: string
  mood: string
  title: string
  body: string
  dateLabel: string
  archived?: boolean
}

export interface ToastMessage {
  id: string
  title: string
  body: string
  actionLabel?: string
}

export interface WorkspaceData {
  user: UserProfile
  stats: FocusStats
  tags: Tag[]
  focusEntries: FocusEntry[]
  preference: Preference
  space: Space
  liveBackground: LiveBackground
  spotifyTrack: SpotifyTrack
  themes: ThemeOption[]
  ambienceChannels: AmbienceChannel[]
  musicTracks: MusicTrack[]
  todoItems: TodoItem[]
  journalEntries: JournalEntry[]
  toasts: ToastMessage[]
}
