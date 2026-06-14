import { AlertCircle, Check, Loader2, Plus } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent } from 'react'
import { loadWorkspaceData } from '../api/client'
import { AmbienceAudio } from '../components/AmbienceAudio'
import { ClockWidget } from '../components/ClockWidget'
import { Dock } from '../components/Dock'
import { FocusPanel } from '../components/FocusPanel'
import { Modal } from '../components/Modal'
import { ProfileRail } from '../components/ProfileRail'
import { SpotifyWidget } from '../components/SpotifyWidget'
import { TimerPanel } from '../components/TimerPanel'
import { ToastStack } from '../components/ToastStack'
import { TopUtilityBar } from '../components/TopUtilityBar'
import { WelcomeOverlay } from '../components/WelcomeOverlay'
import { WorkspacePanel } from '../components/WorkspacePanel'
import { WorkspaceScene } from '../components/WorkspaceScene'
import { dockPanels, workspaceData as fallbackData } from '../fixtures/appData'
import { usePersistentState } from '../lib/persistence'
import type {
  AmbienceAnimation,
  AmbienceChannel,
  DockPanel,
  FocusEntry,
  JournalEntry,
  MusicTrack,
  ThemeOption,
  ThemeMode,
  TimerSettings,
  TimerMode,
  TodoItem,
  WorkspaceData,
} from '../types/models'

type ActiveModal =
  | 'goal'
  | 'edit-goal'
  | 'session'
  | 'settings'
  | 'notes'
  | 'report'
  | 'focus-settings'
  | 'focus-history'
  | null
type AuthBlockedPanel = Extract<DockPanel, 'todo' | 'stats' | 'journal'>

interface FocusDraft {
  id: string
  title: string
  tag: string
  durationMinutes: number
  notes: string
  status: FocusEntry['status']
}

interface SessionDraft {
  title: string
  tag: string
  durationMinutes: number
  notes: string
}

interface ActiveFocusSession extends SessionDraft {
  id: string
  entryId: string
  startedAt: string
}

const modeDurationKey = {
  focus: 'focusMinutes',
  shortBreak: 'shortBreakMinutes',
  longBreak: 'longBreakMinutes',
} as const

function shouldShowGuidedFocusMode() {
  return window.matchMedia('(max-width: 620px)').matches
}

const focusModeIdleDelayMs = 2000
const ambienceStateVersion = 'prod-sound-map-20260609'

function normalizeAmbienceKey(value: string) {
  const key = value.toLowerCase().replace(/\s+/g, '-')

  return key === 'fireplace' ? 'campfire' : key
}

function markAmbienceStateVersion() {
  try {
    window.localStorage.setItem('wonderspace:ambience-version', ambienceStateVersion)
  } catch {
    // The local reconstruction can still run when browser storage is unavailable.
  }
}

function shouldResetAmbienceStateVersion() {
  try {
    return window.localStorage.getItem('wonderspace:ambience-version') !== ambienceStateVersion
  } catch {
    return false
  }
}

const authGateCopy: Record<
  AuthBlockedPanel,
  {
    message: string
    showSignup: boolean
  }
> = {
  todo: {
    message: 'Create an account to add Todos',
    showSignup: false,
  },
  stats: {
    message: 'Create an account to access our Stats feature',
    showSignup: true,
  },
  journal: {
    message: 'Create an account to access our Journal feature',
    showSignup: true,
  },
}

const persistedKeys = [
  'wonderspace:greeting-dismissed',
  'wonderspace:timer-settings',
  'wonderspace:focus-entries',
  'wonderspace:selected-theme',
  'wonderspace:selected-theme-mode',
  'wonderspace:ambience',
  'wonderspace:ambience-version',
  'wonderspace:ambience-animation',
  'wonderspace:selected-music',
  'wonderspace:music-playing',
  'wonderspace:music-volume',
  'wonderspace:todo-items',
  'wonderspace:journal-entries',
]

function writePersistentValue(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Persistence mirrors the browser app, but local UI state still owns the interaction.
  }
}

export function PomodoroRoute() {
  const [data, setData] = useState<WorkspaceData>(fallbackData)
  const [isLoading, setIsLoading] = useState(true)
  const [greetingDismissed, setGreetingDismissed] = usePersistentState(
    'wonderspace:greeting-dismissed',
    false,
  )
  const [activePanel, setActivePanel] = useState<DockPanel>(
    fallbackData.preference.activePanel,
  )
  const [activeModal, setActiveModal] = useState<ActiveModal>(null)
  const [timerMode, setTimerMode] = useState<TimerMode>('focus')
  const [timerSettings, setTimerSettings] = usePersistentState<TimerSettings>(
    'wonderspace:timer-settings',
    fallbackData.preference.timerSettings,
  )
  const [settingsDraft, setSettingsDraft] = useState<TimerSettings>(
    fallbackData.preference.timerSettings,
  )
  const [timerSeconds, setTimerSeconds] = useState(
    fallbackData.preference.timerSettings.focusMinutes * 60,
  )
  const [isRunning, setIsRunning] = useState(false)
  const [entries, setEntries] = usePersistentState<FocusEntry[]>(
    'wonderspace:focus-entries',
    fallbackData.focusEntries,
  )
  const [selectedThemeId, setSelectedThemeId] = usePersistentState(
    'wonderspace:selected-theme',
    fallbackData.themes[0].id,
  )
  const [selectedThemeMode, setSelectedThemeMode] = usePersistentState<ThemeMode>(
    'wonderspace:selected-theme-mode',
    fallbackData.preference.themeMode,
  )
  const [ambienceChannels, setAmbienceChannels] = usePersistentState<AmbienceChannel[]>(
    'wonderspace:ambience',
    fallbackData.ambienceChannels,
  )
  const [selectedAnimation, setSelectedAnimation] = usePersistentState<AmbienceAnimation>(
    'wonderspace:ambience-animation',
    fallbackData.preference.ambienceAnimation,
  )
  const [selectedMusicId, setSelectedMusicId] = usePersistentState(
    'wonderspace:selected-music',
    fallbackData.musicTracks[0].id,
  )
  const [isMusicPlaying, setIsMusicPlaying] = usePersistentState(
    'wonderspace:music-playing',
    false,
  )
  const [musicVolume, setMusicVolume] = usePersistentState(
    'wonderspace:music-volume',
    72,
  )
  const [musicProgress, setMusicProgress] = useState(42)
  const [, setTodoItems] = usePersistentState<TodoItem[]>(
    'wonderspace:todo-items',
    fallbackData.todoItems,
  )
  const [, setJournalEntries] = usePersistentState<JournalEntry[]>(
    'wonderspace:journal-entries',
    fallbackData.journalEntries,
  )
  const [toasts, setToasts] = useState(fallbackData.toasts)
  const [goalTitle, setGoalTitle] = useState('')
  const [focusDraft, setFocusDraft] = useState<FocusDraft | null>(null)
  const [sessionDraft, setSessionDraft] = useState<SessionDraft>({
    title: '',
    tag: fallbackData.tags[0].label,
    durationMinutes: fallbackData.preference.timerSettings.focusMinutes,
    notes: '',
  })
  const [activeSession, setActiveSession] = useState<ActiveFocusSession | null>(null)
  const [formError, setFormError] = useState('')
  const [reportDraft, setReportDraft] = useState('')
  const [isFocusModeActive, setIsFocusModeActive] = useState(false)
  const [isFocusModeIdle, setIsFocusModeIdle] = useState(false)
  const [showFocusGuide, setShowFocusGuide] = useState(false)
  const [authBlockedPanel, setAuthBlockedPanel] = useState<AuthBlockedPanel | null>(null)
  const [authToastMessage, setAuthToastMessage] = useState('')
  const [authSignupFeature, setAuthSignupFeature] = useState<AuthBlockedPanel | null>(null)
  const [isPomoMenuCollapsed, setIsPomoMenuCollapsed] = useState(false)
  const focusModeTimeoutRef = useRef<number | null>(null)
  const timerDeadlineRef = useRef<number | null>(null)
  const timerSecondsRef = useRef(timerSeconds)

  const setTimerSecondsValue = useCallback((seconds: number) => {
    const cleanSeconds = Math.max(0, Math.round(seconds))

    timerSecondsRef.current = cleanSeconds
    setTimerSeconds(cleanSeconds)
  }, [])

  const getRemainingTimerSeconds = useCallback(() => {
    const deadline = timerDeadlineRef.current

    if (!deadline) {
      return Math.max(0, timerSecondsRef.current)
    }

    return Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
  }, [])

  const clearTimerDeadline = useCallback(() => {
    timerDeadlineRef.current = null
  }, [])

  const armTimerDeadline = useCallback((seconds = timerSecondsRef.current) => {
    const cleanSeconds = Math.max(0, Math.round(seconds))

    timerSecondsRef.current = cleanSeconds
    timerDeadlineRef.current = Date.now() + cleanSeconds * 1000
  }, [])

  useEffect(() => {
    let isCurrent = true

    loadWorkspaceData().then((workspace) => {
      if (!isCurrent) {
        return
      }

      setData(workspace)
      setToasts(workspace.toasts)
      setIsLoading(false)
    })

    return () => {
      isCurrent = false
    }
  }, [])

  useEffect(() => {
    timerSecondsRef.current = timerSeconds
  }, [timerSeconds])

  useEffect(() => {
    if (!isMusicPlaying) {
      return
    }

    const intervalId = window.setInterval(() => {
      setMusicProgress((current) => (current >= 98 ? 0 : current + 1))
    }, 1400)

    return () => window.clearInterval(intervalId)
  }, [isMusicPlaying])

  useEffect(() => {
    if (!data.themes.some((theme) => theme.id === selectedThemeId)) {
      const firstTheme = data.themes[0] ?? fallbackData.themes[0]

      setSelectedThemeId(firstTheme.id)
      setSelectedThemeMode(firstTheme.mode)
    }

    setAmbienceChannels((current) => {
      const shouldResetAmbienceDefaults = shouldResetAmbienceStateVersion()
      const currentByKey = new Map<string, AmbienceChannel>()
      current.forEach((channel) => {
        currentByKey.set(normalizeAmbienceKey(channel.id), channel)
        currentByKey.set(normalizeAmbienceKey(channel.label), channel)
      })
      const nextChannels = data.ambienceChannels.map((defaultChannel) => {
        if (shouldResetAmbienceDefaults) {
          return defaultChannel
        }

        const existing =
          currentByKey.get(normalizeAmbienceKey(defaultChannel.id)) ??
          currentByKey.get(normalizeAmbienceKey(defaultChannel.label))

        if (!existing) {
          return defaultChannel
        }

        return {
          ...defaultChannel,
          enabled: existing.enabled,
          volume: existing.volume,
        }
      })
      const currentSignature = current
        .map(
          (channel) =>
            `${channel.id}:${channel.label}:${channel.enabled}:${channel.volume}:${channel.audioUrl ?? ''}`,
        )
        .join('|')
      const nextSignature = nextChannels
        .map(
          (channel) =>
            `${channel.id}:${channel.label}:${channel.enabled}:${channel.volume}:${channel.audioUrl ?? ''}`,
        )
        .join('|')

      if (currentSignature === nextSignature && !shouldResetAmbienceDefaults) {
        return current
      }

      writePersistentValue('wonderspace:ambience', nextChannels)
      markAmbienceStateVersion()
      return nextChannels
    })
  }, [
    data.ambienceChannels,
    data.themes,
    selectedThemeId,
    setAmbienceChannels,
    setSelectedThemeId,
    setSelectedThemeMode,
  ])

  useEffect(() => {
    document.body.classList.toggle('driver-active', showFocusGuide)
    document.body.classList.toggle('driver-fade', showFocusGuide)

    return () => {
      document.body.classList.remove('driver-active', 'driver-fade')
    }
  }, [showFocusGuide])

  useEffect(() => {
    function clearFocusModeTimeout() {
      if (focusModeTimeoutRef.current) {
        window.clearTimeout(focusModeTimeoutRef.current)
        focusModeTimeoutRef.current = null
      }
    }

    const isCompactFocusViewport = window.matchMedia('(max-width: 620px)').matches

    if (
      !isFocusModeActive ||
      activeModal ||
      !greetingDismissed ||
      showFocusGuide ||
      isCompactFocusViewport
    ) {
      clearFocusModeTimeout()
      return clearFocusModeTimeout
    }

    function scheduleIdleCollapse() {
      clearFocusModeTimeout()
      focusModeTimeoutRef.current = window.setTimeout(() => {
        setIsFocusModeIdle(true)
      }, focusModeIdleDelayMs)
    }

    function revealWorkspaceChrome() {
      setIsFocusModeIdle(false)
      scheduleIdleCollapse()
    }

    scheduleIdleCollapse()

    window.addEventListener('mousemove', revealWorkspaceChrome)
    window.addEventListener('mousedown', revealWorkspaceChrome)
    window.addEventListener('keydown', revealWorkspaceChrome)
    window.addEventListener('touchstart', revealWorkspaceChrome)

    return () => {
      clearFocusModeTimeout()
      window.removeEventListener('mousemove', revealWorkspaceChrome)
      window.removeEventListener('mousedown', revealWorkspaceChrome)
      window.removeEventListener('keydown', revealWorkspaceChrome)
      window.removeEventListener('touchstart', revealWorkspaceChrome)
    }
  }, [activeModal, greetingDismissed, isFocusModeActive, showFocusGuide])

  useEffect(() => {
    if (!isRunning) {
      return
    }

    if (!timerDeadlineRef.current) {
      armTimerDeadline(timerSecondsRef.current)
    }

    let didComplete = false

    function completeTimer() {
      if (didComplete) {
        return
      }

      didComplete = true
      clearTimerDeadline()
      setTimerSecondsValue(0)
      setIsRunning(false)
      setIsFocusModeActive(false)
      setIsFocusModeIdle(false)
      setShowFocusGuide(false)

      if (activeSession) {
        const completedSession = activeSession

        setEntries((current) =>
          current.map((entry) =>
            entry.id === completedSession.entryId
              ? {
                  ...entry,
                  durationMinutes: completedSession.durationMinutes,
                  notes: completedSession.notes || entry.notes,
                  status: 'complete',
                }
              : entry,
          ),
        )
        setActiveSession(null)
        setTimerMode('shortBreak')
        window.setTimeout(
          () => setTimerSecondsValue(timerSettings.shortBreakMinutes * 60),
          0,
        )
        setToasts((items) => [
          {
            id: `toast_${Date.now()}`,
            title: 'Session saved',
            body: 'Timer completed and the local focus item was marked complete.',
            actionLabel: 'Dismiss',
          },
          ...items,
        ])
        return
      }

      setToasts((items) => [
        {
          id: `toast_${Date.now()}`,
          title: 'Session complete',
          body: 'A break state is ready to reconstruct in the next capture pass.',
          actionLabel: 'Dismiss',
        },
        ...items,
      ])
    }

    function syncTimerWithClock() {
      const remainingSeconds = getRemainingTimerSeconds()

      setTimerSecondsValue(remainingSeconds)

      if (remainingSeconds <= 0) {
        completeTimer()
      }
    }

    syncTimerWithClock()

    const intervalId = window.setInterval(syncTimerWithClock, 250)

    document.addEventListener('visibilitychange', syncTimerWithClock)
    window.addEventListener('focus', syncTimerWithClock)

    return () => {
      window.clearInterval(intervalId)
      document.removeEventListener('visibilitychange', syncTimerWithClock)
      window.removeEventListener('focus', syncTimerWithClock)
    }
  }, [
    activeSession,
    armTimerDeadline,
    clearTimerDeadline,
    getRemainingTimerSeconds,
    isRunning,
    setEntries,
    setTimerSecondsValue,
    timerSettings.shortBreakMinutes,
  ])

  useEffect(() => {
    if (!authToastMessage) {
      return
    }

    const timeoutId = window.setTimeout(() => {
      setAuthToastMessage('')
    }, 3600)

    return () => window.clearTimeout(timeoutId)
  }, [authToastMessage])

  const closeAuthGate = useCallback(() => {
    setAuthSignupFeature(null)
    setAuthToastMessage('')
  }, [])

  function pushToast(title: string, body: string) {
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title,
        body,
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  const handleDockPanelChange = useCallback(
    (panel: DockPanel) => {
      if (panel === 'pomo') {
        setActivePanel('pomo')
        setAuthBlockedPanel(null)
        closeAuthGate()
        setShowFocusGuide(false)
        setIsPomoMenuCollapsed((current) => (activePanel === 'pomo' ? !current : false))
        return
      }

      if (panel === 'todo' || panel === 'stats' || panel === 'journal') {
        const blockedPanel = panel
        const copy = authGateCopy[blockedPanel]

        setActivePanel(blockedPanel)
        setAuthBlockedPanel(blockedPanel)
        setIsPomoMenuCollapsed(false)
        setAuthToastMessage(copy.message)
        setAuthSignupFeature(copy.showSignup ? blockedPanel : null)
        setActiveModal(null)
        setShowFocusGuide(false)
        return
      }

      setActivePanel(panel)
      setAuthBlockedPanel(null)
      setIsPomoMenuCollapsed(false)
      closeAuthGate()
    },
    [activePanel, closeAuthGate, setActivePanel],
  )

  useEffect(() => {
    function isEditingTarget(target: EventTarget | null) {
      if (!(target instanceof HTMLElement)) {
        return false
      }

      return ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
    }

    function handleKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape' && authSignupFeature) {
        closeAuthGate()
        return
      }

      if (event.key === 'Escape' && activeModal) {
        setActiveModal(null)
        return
      }

      if (activeModal || !greetingDismissed || isEditingTarget(event.target)) {
        return
      }

      if (event.code === 'Space') {
        event.preventDefault()

        if (isRunning) {
          const remainingSeconds = getRemainingTimerSeconds()

          clearTimerDeadline()
          setTimerSecondsValue(remainingSeconds)
          setIsRunning(false)
          setShowFocusGuide(false)
          return
        }

        const secondsToRun = Math.max(0, timerSecondsRef.current)

        if (secondsToRun > 0) {
          armTimerDeadline(secondsToRun)
          const shouldShowGuide = shouldShowGuidedFocusMode()

          setIsRunning(true)
          setIsFocusModeActive(true)
          setIsFocusModeIdle(!shouldShowGuide)
          setShowFocusGuide(shouldShowGuide)
        }
        return
      }

      if (event.key.toLowerCase() === 'r') {
        clearTimerDeadline()
        setIsRunning(false)
        setIsFocusModeActive(false)
        setIsFocusModeIdle(false)
        setShowFocusGuide(false)
        setTimerSecondsValue(timerSettings[modeDurationKey[timerMode]] * 60)
        return
      }

      const panelIndex = Number(event.key) - 1
      if (panelIndex >= 0 && panelIndex < dockPanels.length) {
        handleDockPanelChange(dockPanels[panelIndex].id)
      }
    }

    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [
    activeModal,
    armTimerDeadline,
    authSignupFeature,
    clearTimerDeadline,
    closeAuthGate,
    getRemainingTimerSeconds,
    greetingDismissed,
    handleDockPanelChange,
    isRunning,
    setTimerSecondsValue,
    timerMode,
    timerSettings,
  ])

  const settings = timerSettings
  const showGreeting = !greetingDismissed
  const selectedTheme =
    data.themes.find((theme) => theme.id === selectedThemeId) ?? data.themes[0]
  const selectedBackgroundUrl =
    selectedTheme?.backgroundUrl ?? selectedTheme?.imageUrl ?? data.liveBackground.imageUrl
  const selectedMusic =
    data.musicTracks.find((track) => track.id === selectedMusicId) ??
    data.musicTracks[0] ??
    fallbackData.musicTracks[0]

  function activateFocusMode(withGuide = false) {
    const shouldShowGuide = withGuide && shouldShowGuidedFocusMode()

    setIsFocusModeActive(true)
    setIsFocusModeIdle(withGuide && !shouldShowGuide)
    setShowFocusGuide(shouldShowGuide)
  }

  function exitFocusMode() {
    setIsFocusModeActive(false)
    setIsFocusModeIdle(false)
    setShowFocusGuide(false)
  }

  function handleFocusModeToggle() {
    if (isFocusModeActive) {
      exitFocusMode()
      return
    }

    activateFocusMode(false)
  }

  function handleTimerToggle() {
    if (isRunning) {
      const remainingSeconds = getRemainingTimerSeconds()

      clearTimerDeadline()
      setTimerSecondsValue(remainingSeconds)
      setIsRunning(false)
      setShowFocusGuide(false)
      return
    }

    const secondsToRun = Math.max(0, timerSecondsRef.current)

    if (secondsToRun > 0) {
      armTimerDeadline(secondsToRun)
      setIsRunning(true)
      activateFocusMode(true)
    }
  }

  function setMode(mode: TimerMode) {
    clearTimerDeadline()
    setTimerMode(mode)
    setIsRunning(false)
    setShowFocusGuide(false)
    setTimerSecondsValue(settings[modeDurationKey[mode]] * 60)
  }

  function resetTimer() {
    clearTimerDeadline()
    setIsRunning(false)
    exitFocusMode()
    setTimerSecondsValue(settings[modeDurationKey[timerMode]] * 60)
  }

  function openSettingsModal() {
    setSettingsDraft(timerSettings)
    setActiveModal('settings')
  }

  function openSessionModal() {
    const suggestedEntry =
      entries.find((entry) => entry.status !== 'complete') ?? entries[0]

    setSessionDraft({
      title: suggestedEntry?.title ?? '',
      tag: suggestedEntry?.tag ?? data.tags[0]?.label ?? fallbackData.tags[0].label,
      durationMinutes: timerSettings.focusMinutes,
      notes: suggestedEntry?.notes ?? '',
    })
    setFormError('')
    setActiveModal('session')
  }

  function updateSettingsDraft(key: keyof TimerSettings, value: number) {
    const maxByKey: Record<keyof TimerSettings, number> = {
      focusMinutes: 90,
      shortBreakMinutes: 30,
      longBreakMinutes: 60,
      rounds: 12,
    }
    const cleanValue = Math.max(1, Math.min(maxByKey[key], Math.round(value || 1)))

    setSettingsDraft((current) => ({
      ...current,
      [key]: cleanValue,
    }))
  }

  function updateTimerSettings(nextSettings: TimerSettings) {
    setTimerSettings(nextSettings)
    if (!isRunning) {
      clearTimerDeadline()
      setTimerSecondsValue(nextSettings[modeDurationKey[timerMode]] * 60)
    }
  }

  function saveTimerSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTimerSettings(settingsDraft)
    clearTimerDeadline()
    setIsRunning(false)
    exitFocusMode()
    setTimerSecondsValue(settingsDraft[modeDurationKey[timerMode]] * 60)
    setActiveModal(null)
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Timer updated',
        body: 'Settings were saved to local reconstruction state.',
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function addGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const cleanTitle = goalTitle.trim()
    if (!cleanTitle) {
      setFormError('Add a title before saving the goal.')
      return
    }

    const newEntry: FocusEntry = {
      id: `focus_${entries.length + 1}`,
      title: cleanTitle,
      tag: 'Study',
      durationMinutes: settings.focusMinutes,
      status: 'planned',
      createdAt: new Date().toISOString(),
    }

    setEntries((current) => [newEntry, ...current])
    setGoalTitle('')
    setFormError('')
    setActiveModal(null)
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Goal added',
        body: 'Saved locally as sanitized mock state.',
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function openEditGoal(entry: FocusEntry) {
    setFocusDraft({
      id: entry.id,
      title: entry.title,
      tag: entry.tag,
      durationMinutes: entry.durationMinutes,
      notes: entry.notes ?? '',
      status: entry.status,
    })
    setFormError('')
    setActiveModal('edit-goal')
  }

  function updateFocusDraft(changes: Partial<FocusDraft>) {
    setFocusDraft((current) => (current ? { ...current, ...changes } : current))
  }

  function saveEditedGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!focusDraft) {
      return
    }

    const cleanTitle = focusDraft.title.trim()
    if (!cleanTitle) {
      setFormError('Keep a title on the focus goal before saving.')
      return
    }

    setEntries((current) =>
      current.map((entry) =>
        entry.id === focusDraft.id
          ? {
              ...entry,
              title: cleanTitle,
              tag: focusDraft.tag,
              durationMinutes: Math.max(1, Math.round(focusDraft.durationMinutes || 1)),
              notes: focusDraft.notes.trim() || undefined,
              status: focusDraft.status,
            }
          : entry,
      ),
    )
    setFocusDraft(null)
    setFormError('')
    setActiveModal(null)
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Goal updated',
        body: 'The focus item was updated in local reconstruction state.',
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function handleFocusStatusChange(entryId: string, status: FocusEntry['status']) {
    setEntries((current) =>
      current.map((entry) => (entry.id === entryId ? { ...entry, status } : entry)),
    )
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: status === 'complete' ? 'Goal completed' : 'Goal reopened',
        body: 'Status changed locally without contacting production services.',
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function updateSessionDraft(changes: Partial<SessionDraft>) {
    setSessionDraft((current) => ({ ...current, ...changes }))
  }

  function startFocusSession(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const cleanTitle = sessionDraft.title.trim()
    if (!cleanTitle) {
      setFormError('Add a session title before starting.')
      return
    }

    const cleanDuration = Math.max(1, Math.min(180, Math.round(sessionDraft.durationMinutes || 1)))
    const startedAt = new Date().toISOString()
    const entryId = `focus_${Date.now()}`
    const session: ActiveFocusSession = {
      id: `session_${Date.now()}`,
      entryId,
      title: cleanTitle,
      tag: sessionDraft.tag,
      durationMinutes: cleanDuration,
      notes: sessionDraft.notes.trim(),
      startedAt,
    }

    setEntries((current) => [
      {
        id: entryId,
        title: cleanTitle,
        tag: sessionDraft.tag,
        durationMinutes: cleanDuration,
        status: 'active',
        createdAt: startedAt,
        notes: session.notes || undefined,
      },
      ...current.map((entry) =>
        entry.status === 'active' ? { ...entry, status: 'planned' as const } : entry,
      ),
    ])
    setActiveSession(session)
    setActivePanel('pomo')
    setTimerMode('focus')
    setTimerSecondsValue(cleanDuration * 60)
    armTimerDeadline(cleanDuration * 60)
    setIsRunning(true)
    activateFocusMode(true)
    setActiveModal(null)
    setFormError('')
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Session started',
        body: 'A local focus session is now linked to the timer.',
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function finishActiveSession(session = activeSession, fromTimer = false) {
    if (!session) {
      return
    }

    setEntries((current) =>
      current.map((entry) =>
        entry.id === session.entryId
          ? {
              ...entry,
              durationMinutes: session.durationMinutes,
              notes: session.notes || entry.notes,
              status: 'complete',
            }
          : entry,
      ),
    )
    setActiveSession(null)
    clearTimerDeadline()
    setIsRunning(false)
    exitFocusMode()
    setTimerMode('shortBreak')
    window.setTimeout(() => setTimerSecondsValue(settings.shortBreakMinutes * 60), 0)
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Session saved',
        body: fromTimer
          ? 'Timer completed and the local focus item was marked complete.'
          : 'The local focus item was marked complete.',
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function cancelActiveSession() {
    if (!activeSession) {
      return
    }

    setEntries((current) =>
      current.map((entry) =>
        entry.id === activeSession.entryId ? { ...entry, status: 'planned' } : entry,
      ),
    )
    setActiveSession(null)
    clearTimerDeadline()
    setIsRunning(false)
    exitFocusMode()
    setTimerMode('focus')
    setTimerSecondsValue(settings.focusMinutes * 60)
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Session cancelled',
        body: 'The local timer session was stopped without calling production services.',
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function handleThemeSelect(theme: ThemeOption) {
    writePersistentValue('wonderspace:selected-theme', theme.id)
    writePersistentValue('wonderspace:selected-theme-mode', theme.mode)
    setSelectedThemeId(theme.id)
    setSelectedThemeMode(theme.mode)
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Theme changed',
        body: `${theme.name} is active in local state.`,
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function handleThemeModeChange(mode: ThemeMode) {
    setSelectedThemeMode(mode)
    writePersistentValue('wonderspace:selected-theme-mode', mode)

    const activeTheme = data.themes.find((theme) => theme.id === selectedThemeId)
    if (activeTheme?.mode === mode) {
      return
    }

    const nextTheme = data.themes.find((theme) => theme.mode === mode)
    if (nextTheme) {
      writePersistentValue('wonderspace:selected-theme', nextTheme.id)
      setSelectedThemeId(nextTheme.id)
    }
  }

  function handleAmbienceChange(channelId: string, changes: Partial<AmbienceChannel>) {
    setAmbienceChannels((current) => {
      const nextChannels = current.map((channel) =>
        channel.id === channelId ? { ...channel, ...changes } : channel,
      )

      writePersistentValue('wonderspace:ambience', nextChannels)
      return nextChannels
    })
  }

  function handleAnimationChange(animation: AmbienceAnimation) {
    writePersistentValue('wonderspace:ambience-animation', animation)
    setSelectedAnimation(animation)
  }

  function restoreAmbience() {
    writePersistentValue('wonderspace:ambience', fallbackData.ambienceChannels)
    markAmbienceStateVersion()
    writePersistentValue(
      'wonderspace:ambience-animation',
      fallbackData.preference.ambienceAnimation,
    )
    setAmbienceChannels(fallbackData.ambienceChannels)
    setSelectedAnimation(fallbackData.preference.ambienceAnimation)
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Ambience restored',
        body: 'The default local ambience mix was restored.',
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function handleMusicSelect(track: MusicTrack) {
    writePersistentValue('wonderspace:selected-music', track.id)
    writePersistentValue('wonderspace:music-playing', true)
    setSelectedMusicId(track.id)
    setIsMusicPlaying(true)
    setMusicProgress(0)
    setToasts((current) => [
      {
        id: `toast_${Date.now()}`,
        title: 'Music queued',
        body: `${track.title} is selected locally.`,
        actionLabel: 'Dismiss',
      },
      ...current,
    ])
  }

  function toggleMusicPlayback() {
    setIsMusicPlaying((current) => !current)
  }

  function handleMusicNext() {
    const currentIndex = data.musicTracks.findIndex((track) => track.id === selectedMusicId)
    const nextTrack =
      data.musicTracks[(currentIndex + 1 + data.musicTracks.length) % data.musicTracks.length] ??
      data.musicTracks[0]

    if (nextTrack) {
      handleMusicSelect(nextTrack)
    }
  }

  function handleMusicVolumeChange(volume: number) {
    setMusicVolume(Math.max(0, Math.min(100, Math.round(volume || 0))))
  }

  function closeWorkspacePanel() {
    setActivePanel('pomo')
    setAuthBlockedPanel(null)
    setIsPomoMenuCollapsed(true)
    closeAuthGate()
    setShowFocusGuide(false)
  }

  function closeTimerMenu() {
    setActivePanel('pomo')
    setAuthBlockedPanel(null)
    setIsPomoMenuCollapsed(true)
    closeAuthGate()
    setShowFocusGuide(false)
  }

  function openSignupPrompt(message = 'Create an account to unlock this WonderSpace feature') {
    setAuthBlockedPanel(null)
    setAuthSignupFeature('stats')
    setAuthToastMessage(message)
    setActiveModal(null)
    setShowFocusGuide(false)
  }

  function showLoginPrompt() {
    setAuthBlockedPanel(null)
    setAuthSignupFeature(null)
    setAuthToastMessage('Login is a production auth flow; this local copy keeps the captured frontend shell.')
    setActiveModal(null)
  }

  function openReportModal(prefill = '') {
    setReportDraft(prefill)
    setFormError('')
    setActiveModal('report')
  }

  function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanReport = reportDraft.trim()

    if (!cleanReport) {
      setFormError('Add a short note before sending feedback.')
      return
    }

    setActiveModal(null)
    setFormError('')
    setReportDraft('')
    pushToast('Feedback saved', 'The report was stored in local reconstruction state.')
  }

  function saveFocusSettings() {
    setActiveModal(null)
    pushToast('Focus settings saved', 'The local focus controls acknowledged the settings action.')
  }

  async function handleFullscreenToggle() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
        pushToast('Fullscreen exited', 'Workspace chrome returned to the normal browser viewport.')
        return
      }

      await document.documentElement.requestFullscreen()
      pushToast('Fullscreen enabled', 'The local workspace entered fullscreen mode.')
    } catch {
      pushToast('Fullscreen unavailable', 'The browser blocked fullscreen for this local test surface.')
    }
  }

  function resetLocalWorkspace() {
    persistedKeys.forEach((key) => window.localStorage.removeItem(key))
    setGreetingDismissed(false)
    setActivePanel(fallbackData.preference.activePanel)
    setTimerSettings(fallbackData.preference.timerSettings)
    setSettingsDraft(fallbackData.preference.timerSettings)
    setTimerMode('focus')
    clearTimerDeadline()
    setTimerSecondsValue(fallbackData.preference.timerSettings.focusMinutes * 60)
    setIsRunning(false)
    setIsPomoMenuCollapsed(false)
    exitFocusMode()
    setEntries(fallbackData.focusEntries)
    setActiveSession(null)
    setReportDraft('')
    setSessionDraft({
      title: '',
      tag: fallbackData.tags[0].label,
      durationMinutes: fallbackData.preference.timerSettings.focusMinutes,
      notes: '',
    })
    setSelectedThemeId(fallbackData.themes[0].id)
    setSelectedThemeMode(fallbackData.preference.themeMode)
    setAmbienceChannels(fallbackData.ambienceChannels)
    markAmbienceStateVersion()
    setSelectedAnimation(fallbackData.preference.ambienceAnimation)
    setSelectedMusicId(fallbackData.musicTracks[0].id)
    setIsMusicPlaying(false)
    setMusicVolume(72)
    setMusicProgress(42)
    setTodoItems(fallbackData.todoItems)
    setJournalEntries(fallbackData.journalEntries)
    setActiveModal(null)
    setAuthBlockedPanel(null)
    closeAuthGate()
    setToasts([
      {
        id: `toast_${Date.now()}`,
        title: 'Workspace reset',
        body: 'Local reconstruction state was restored to fixture defaults.',
        actionLabel: 'Dismiss',
      },
    ])
  }

  function focusWorkspaceControls(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    const workspaceControls = document.getElementById('workspace-primary')
    workspaceControls?.focus()
    workspaceControls?.scrollIntoView({ block: 'center' })
  }

  const focusModeButtonClassName = [
    'focusModeButton',
    isFocusModeActive ? 'focusModeButton--active' : '',
    isFocusModeIdle ? 'focusModeButton--idle' : '',
    showFocusGuide ? 'driver-no-interaction driver-active-element' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const selectedDockPanel = authBlockedPanel || isPomoMenuCollapsed ? null : activePanel
  const isTimerMenuVisible =
    activePanel === 'pomo' && !authBlockedPanel && !isPomoMenuCollapsed

  function renderWorkspacePanel(panel: Extract<DockPanel, 'theme' | 'ambience' | 'music'>) {
    return (
      <WorkspacePanel
        activePanel={panel}
        themes={data.themes}
        selectedThemeId={selectedThemeId}
        selectedThemeMode={selectedThemeMode}
        ambienceChannels={ambienceChannels}
        selectedAnimation={selectedAnimation}
        musicTracks={data.musicTracks}
        selectedMusicId={selectedMusicId}
        onThemeModeChange={handleThemeModeChange}
        onThemeSelect={handleThemeSelect}
        onAmbienceChange={handleAmbienceChange}
        onAnimationChange={handleAnimationChange}
        onAmbienceRestore={restoreAmbience}
        onMusicSelect={handleMusicSelect}
        onClosePanel={closeWorkspacePanel}
        onMusicFeedback={() => openReportModal('Music feedback: ')}
      />
    )
  }

  function renderFocusPanel() {
    return (
      <FocusPanel
        entries={entries}
        stats={data.stats}
        tags={data.tags}
        onAddGoal={() => setActiveModal('goal')}
        onNewSession={openSessionModal}
        onEditGoal={openEditGoal}
        onStatusChange={handleFocusStatusChange}
        onSettings={() => setActiveModal('focus-settings')}
        onHistory={() => setActiveModal('focus-history')}
        onCreateTag={() => pushToast('Create tag', 'Tag creation is represented locally in the focus menu.')}
        onEditTags={() => pushToast('Edit tags', 'Tag editing is represented locally in the focus menu.')}
      />
    )
  }

  return (
    <WorkspaceScene
      animationMode={selectedAnimation}
      backgroundUrl={selectedBackgroundUrl}
      isDriverActive={showFocusGuide}
      isFocusModeActive={isFocusModeActive}
      isFocusModeIdle={isFocusModeActive && isFocusModeIdle}
      themeMode={selectedThemeMode}
    >
      <AmbienceAudio channels={ambienceChannels} />
      <a className="skip-link" href="#workspace-primary" onClick={focusWorkspaceControls}>
        Skip to workspace controls
      </a>
      <TopUtilityBar
        user={data.user}
        onSettings={openSettingsModal}
        onNote={() => setActiveModal('notes')}
        onRemoveAds={() => openSignupPrompt('Create an account to remove ads')}
        onReportIssue={() => openReportModal()}
        onFullscreen={handleFullscreenToggle}
      />
      <button
        id="focusModeBtn"
        className={focusModeButtonClassName}
        type="button"
        aria-controls={showFocusGuide ? 'driver-popover-content' : undefined}
        aria-expanded={showFocusGuide || undefined}
        aria-label={isFocusModeActive ? 'Exit focus mode' : 'Focus mode'}
        aria-pressed={isFocusModeActive}
        onClick={handleFocusModeToggle}
      />
      <ClockWidget />
      <ProfileRail
        onAddGoal={() => setActiveModal('goal')}
        onSignup={() => openSignupPrompt('Create an account to start tracking focus')}
        onLogin={showLoginPrompt}
        onLoginToTrack={() => openSignupPrompt('Login or create an account to track focus')}
      />

      <section
        className={`workspace-grid workspace-grid--${activePanel}`}
        id="workspace-primary"
        tabIndex={-1}
        aria-label="WonderSpace local reconstruction"
      >
        <div className="workspace-grid__left">
          <SpotifyWidget
            track={{
              title: selectedMusic.title,
              artist: selectedMusic.artist,
              coverUrl: selectedMusic.coverUrl,
              durationLabel: selectedMusic.durationLabel,
            }}
            isPlaying={isMusicPlaying}
            volume={musicVolume}
            progress={musicProgress}
            onToggle={toggleMusicPlayback}
            onNext={handleMusicNext}
            onVolumeChange={handleMusicVolumeChange}
          />
        </div>

        <TimerPanel
          mode={timerMode}
          seconds={timerSeconds}
          settings={settings}
          isRunning={isRunning}
          isMenuVisible={isTimerMenuVisible}
          showFocusGuide={showFocusGuide}
          activeSession={activeSession}
          onModeChange={setMode}
          onSettingsChange={updateTimerSettings}
          onToggle={handleTimerToggle}
          onReset={resetTimer}
          onSettings={openSettingsModal}
          onCloseMenu={closeTimerMenu}
          onCompleteSession={() => finishActiveSession()}
          onCancelSession={cancelActiveSession}
        />

        <section
          className="backgroundMenu menuContainer container"
          aria-label="Background themes"
          aria-hidden={activePanel !== 'theme'}
          style={{ display: activePanel === 'theme' ? undefined : 'none' }}
        >
          {renderWorkspacePanel('theme')}
        </section>

        <section
          className="ambienceMenu menuContainer"
          aria-label="Sounds and animations"
          aria-hidden={activePanel !== 'ambience'}
          style={{ display: activePanel === 'ambience' ? undefined : 'none' }}
        >
          {renderWorkspacePanel('ambience')}
        </section>

        <section
          className="musicMenuContainer menuContainer"
          aria-label="Music"
          aria-hidden={activePanel !== 'music'}
          style={{ display: activePanel === 'music' ? undefined : 'none' }}
        >
          {renderWorkspacePanel('music')}
        </section>

        <section
          className="focusMenuContainer"
          aria-hidden={activePanel !== 'focus'}
          style={{ display: activePanel === 'focus' ? undefined : 'none' }}
        >
          {renderFocusPanel()}
        </section>

        <div className="el-dialog__wrapper statsMenu" style={{ display: 'none' }} />
        <div className="el-dialog__wrapper journalMenu" style={{ display: 'none' }} />
      </section>

      {isLoading ? (
        <div className="loading-state" role="status">
          <Loader2 aria-hidden="true" size={18} />
          Loading local mock data
        </div>
      ) : null}

      <Dock
        activePanel={activePanel}
        selectedPanel={selectedDockPanel}
        onPanelChange={handleDockPanelChange}
      />
      <ToastStack toasts={toasts} onDismiss={(id) => setToasts((items) => items.filter((item) => item.id !== id))} />

      {showGreeting ? (
        <WelcomeOverlay
          user={data.user}
          onEnter={() => {
            setGreetingDismissed(true)
            setToasts((items) => [
              {
                id: `toast_${Date.now()}`,
                title: 'Workspace opened',
                body: 'The reconstructed dock and focus controls are now active.',
                actionLabel: 'Dismiss',
              },
              ...items,
            ])
          }}
        />
      ) : null}

      {authToastMessage ? (
        <div
          className="el-message el-message--error"
          role="alert"
          style={{ top: 20, zIndex: 2000 }}
        >
          <i className="el-message__icon el-icon-error" aria-hidden="true" />
          <p className="el-message__content">{authToastMessage}</p>
        </div>
      ) : null}

      {authSignupFeature ? (
        <div className="vue-portal-target">
          <div
            className="OverlayWrap OverlayWrap--centered"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeAuthGate()
              }
            }}
          >
            <section
              className="ModalDialog__content"
              role="dialog"
              aria-modal="true"
              aria-labelledby="signup-modal-title"
            >
              <button
                className="signupClose"
                type="button"
                aria-label="Close signup"
                onClick={closeAuthGate}
              >
                close
              </button>
              <div className="signupContainer">
                <p id="signup-modal-title" className="mainTitle">
                  Join for Free &amp; Unlock
                </p>
                <ul className="signupBenefits">
                  <li>Advance Focus Tracking</li>
                  <li>Todo Lists</li>
                  <li>Custom Backgrounds</li>
                  <li>Personalised Stats &amp; Analytics</li>
                  <li>and many more...</li>
                </ul>
                <div className="signup_form">
                  <p>
                    By signing up, you agree to and accept our Terms &amp; Conditions and
                    Privacy Policy
                  </p>
                  <div className="ModalDialog__buttons">
                    <button
                      className="signupButton"
                      type="button"
                      onClick={() => {
                        closeAuthGate()
                        pushToast(
                          'Signup captured',
                          'The production signup flow is represented by this local frontend gate.',
                        )
                      }}
                    >
                      Sign Up
                    </button>
                  </div>
                </div>
                <div className="transitSignIn">
                  Already a member?{' '}
                  <a
                    className="signinLink"
                    href="#login"
                    onClick={(event) => {
                      event.preventDefault()
                      closeAuthGate()
                      showLoginPrompt()
                    }}
                  >
                    Login
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      ) : null}

      {activeModal === 'goal' ? (
        <Modal title="Add Goal" onClose={() => setActiveModal(null)}>
          <form className="stack-form" onSubmit={addGoal}>
            <label>
              Goal title
              <input
                value={goalTitle}
                onChange={(event) => {
                  setGoalTitle(event.target.value)
                  setFormError('')
                }}
                placeholder="Finish the next reconstruction pass"
              />
            </label>
            {formError ? (
              <p className="form-error">
                <AlertCircle aria-hidden="true" size={15} />
                {formError}
              </p>
            ) : null}
            <button className="primary-action" type="submit">
              <Check aria-hidden="true" size={17} />
              Save Goal
            </button>
          </form>
        </Modal>
      ) : null}

      {activeModal === 'session' ? (
        <Modal title="New Focus Session" onClose={() => setActiveModal(null)}>
          <form className="stack-form" onSubmit={startFocusSession}>
            <label>
              Session title
              <input
                value={sessionDraft.title}
                onChange={(event) => {
                  updateSessionDraft({ title: event.target.value })
                  setFormError('')
                }}
                placeholder="Plan the next focus block"
              />
            </label>
            <label>
              Session tag
              <select
                value={sessionDraft.tag}
                onChange={(event) => updateSessionDraft({ tag: event.target.value })}
              >
                {data.tags.map((tag) => (
                  <option key={tag.id} value={tag.label}>
                    {tag.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Session minutes
              <input
                min="1"
                max="180"
                type="number"
                value={sessionDraft.durationMinutes}
                onChange={(event) =>
                  updateSessionDraft({ durationMinutes: Number(event.target.value) })
                }
              />
            </label>
            <label>
              Session notes
              <textarea
                value={sessionDraft.notes}
                onChange={(event) => updateSessionDraft({ notes: event.target.value })}
                placeholder="Local session notes"
              />
            </label>
            {formError ? (
              <p className="form-error">
                <AlertCircle aria-hidden="true" size={15} />
                {formError}
              </p>
            ) : null}
            <button className="primary-action" type="submit">
              <Plus aria-hidden="true" size={17} />
              Start Session
            </button>
          </form>
        </Modal>
      ) : null}

      {activeModal === 'edit-goal' && focusDraft ? (
        <Modal title="Edit Goal" onClose={() => setActiveModal(null)}>
          <form className="stack-form" onSubmit={saveEditedGoal}>
            <label>
              Goal title
              <input
                value={focusDraft.title}
                onChange={(event) => {
                  updateFocusDraft({ title: event.target.value })
                  setFormError('')
                }}
                placeholder="Focus goal title"
              />
            </label>
            <label>
              Tag
              <select
                value={focusDraft.tag}
                onChange={(event) => updateFocusDraft({ tag: event.target.value })}
              >
                {data.tags.map((tag) => (
                  <option key={tag.id} value={tag.label}>
                    {tag.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Duration minutes
              <input
                min="1"
                max="180"
                type="number"
                value={focusDraft.durationMinutes}
                onChange={(event) =>
                  updateFocusDraft({ durationMinutes: Number(event.target.value) })
                }
              />
            </label>
            <label>
              Status
              <select
                value={focusDraft.status}
                onChange={(event) =>
                  updateFocusDraft({ status: event.target.value as FocusEntry['status'] })
                }
              >
                <option value="planned">planned</option>
                <option value="active">active</option>
                <option value="complete">complete</option>
              </select>
            </label>
            <label>
              Notes
              <textarea
                value={focusDraft.notes}
                onChange={(event) => updateFocusDraft({ notes: event.target.value })}
                placeholder="Local reconstruction notes"
              />
            </label>
            {formError ? (
              <p className="form-error">
                <AlertCircle aria-hidden="true" size={15} />
                {formError}
              </p>
            ) : null}
            <button className="primary-action" type="submit">
              <Check aria-hidden="true" size={17} />
              Save Goal
            </button>
          </form>
        </Modal>
      ) : null}

      {activeModal === 'settings' ? (
        <Modal title="Timer Settings" onClose={() => setActiveModal(null)}>
          <form className="settings-form" onSubmit={saveTimerSettings}>
            <label>
              Focus minutes
              <input
                min="1"
                max="90"
                type="number"
                value={settingsDraft.focusMinutes}
                onChange={(event) =>
                  updateSettingsDraft('focusMinutes', Number(event.target.value))
                }
              />
            </label>
            <label>
              Short break
              <input
                min="1"
                max="30"
                type="number"
                value={settingsDraft.shortBreakMinutes}
                onChange={(event) =>
                  updateSettingsDraft('shortBreakMinutes', Number(event.target.value))
                }
              />
            </label>
            <label>
              Long break
              <input
                min="1"
                max="60"
                type="number"
                value={settingsDraft.longBreakMinutes}
                onChange={(event) =>
                  updateSettingsDraft('longBreakMinutes', Number(event.target.value))
                }
              />
            </label>
            <label>
              Rounds
              <input
                min="1"
                max="12"
                type="number"
                value={settingsDraft.rounds}
                onChange={(event) => updateSettingsDraft('rounds', Number(event.target.value))}
              />
            </label>
            <div className="settings-form__actions">
              <button className="secondary-action" type="button" onClick={resetTimer}>
                Reset Current Timer
              </button>
              <button className="primary-action" type="submit">
                <Check aria-hidden="true" size={17} />
                Save Settings
              </button>
            </div>
          </form>
        </Modal>
      ) : null}

      {activeModal === 'notes' ? (
        <Modal title="Reconstruction Notes" onClose={() => setActiveModal(null)}>
          <div className="modal-copy">
            <p>
              This local screen uses sanitized fixtures from the capture dossier and does not call
              WonderSpace production APIs.
            </p>
            <button className="secondary-action" type="button" onClick={resetLocalWorkspace}>
              Reset Local State
            </button>
          </div>
        </Modal>
      ) : null}

      {activeModal === 'report' ? (
        <Modal title="Report Issue" onClose={() => setActiveModal(null)}>
          <form className="stack-form" onSubmit={submitReport}>
            <label>
              Feedback
              <textarea
                value={reportDraft}
                onChange={(event) => {
                  setReportDraft(event.target.value)
                  setFormError('')
                }}
                placeholder="Describe what is off in the local reconstruction"
              />
            </label>
            {formError ? (
              <p className="form-error">
                <AlertCircle aria-hidden="true" size={15} />
                {formError}
              </p>
            ) : null}
            <button className="primary-action" type="submit">
              <Check aria-hidden="true" size={17} />
              Send Feedback
            </button>
          </form>
        </Modal>
      ) : null}

      {activeModal === 'focus-settings' ? (
        <Modal title="Focus Settings" onClose={() => setActiveModal(null)}>
          <div className="modal-copy">
            <p>Focus tracking controls are stored locally in this reconstruction.</p>
            <button className="primary-action" type="button" onClick={saveFocusSettings}>
              <Check aria-hidden="true" size={17} />
              Save Focus Settings
            </button>
          </div>
        </Modal>
      ) : null}

      {activeModal === 'focus-history' ? (
        <Modal title="Focus History" onClose={() => setActiveModal(null)}>
          <div className="modal-copy">
            <p>
              {entries.length} local focus {entries.length === 1 ? 'entry is' : 'entries are'} in
              the captured session list.
            </p>
            <button
              className="secondary-action"
              type="button"
              onClick={() => setActiveModal(null)}
            >
              Close History
            </button>
          </div>
        </Modal>
      ) : null}
    </WorkspaceScene>
  )
}
