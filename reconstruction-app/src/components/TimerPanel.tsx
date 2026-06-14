import { Check, Pause, Play, RotateCcw, Settings, X } from 'lucide-react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { useState } from 'react'
import { formatTimer } from '../lib/time'
import type { TimerMode, TimerSettings } from '../types/models'

const modeLabels: Record<TimerMode, string> = {
  focus: 'Focus',
  shortBreak: 'Short Break',
  longBreak: 'Long Break',
}

const modeDurationKey = {
  focus: 'focusMinutes',
  shortBreak: 'shortBreakMinutes',
  longBreak: 'longBreakMinutes',
} as const satisfies Record<TimerMode, keyof TimerSettings>

const focusGuideSteps = [
  {
    title: 'Focus Mode Activated',
    description:
      "The interface will be hidden when you don't interact with the workspace. Click this icon to exit focus mode.",
  },
  {
    title: 'Stay In Flow',
    description:
      'Use the timer controls to pause or reset the session while the background and ambience stay active.',
  },
  {
    title: 'Bring Controls Back',
    description:
      'Move the pointer or press a key to reveal the dock, clock, music player, and workspace controls again.',
  },
] as const

function formatHudTimer(seconds: number) {
  const totalMinutes = Math.max(0, Math.ceil(seconds / 60))
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  return `${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')}`
}

function formatLargeTimer(seconds: number) {
  const cleanSeconds = Math.max(0, seconds)
  const minutes = Math.floor(cleanSeconds / 60)
  const remainingSeconds = cleanSeconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

function getHoursAndMinutes(minutes: number) {
  return {
    hours: Math.floor(minutes / 60),
    minutes: minutes % 60,
  }
}

interface TimerPanelProps {
  mode: TimerMode
  seconds: number
  settings: TimerSettings
  isRunning: boolean
  isMenuVisible?: boolean
  showFocusGuide: boolean
  activeSession?: {
    title: string
    tag: string
    durationMinutes: number
  } | null
  onModeChange: (mode: TimerMode) => void
  onSettingsChange: (settings: TimerSettings) => void
  onToggle: () => void
  onReset: () => void
  onSettings: () => void
  onCloseMenu: () => void
  onCompleteSession: () => void
  onCancelSession: () => void
}

export function TimerPanel({
  mode,
  seconds,
  settings,
  isRunning,
  isMenuVisible = true,
  showFocusGuide,
  activeSession,
  onModeChange,
  onSettingsChange,
  onToggle,
  onReset,
  onSettings,
  onCloseMenu,
  onCompleteSession,
  onCancelSession,
}: TimerPanelProps) {
  const [timerStyle, setTimerStyle] = useState<'Spotlight' | 'Minimalist'>('Spotlight')
  const [focusGuideStep, setFocusGuideStep] = useState(0)
  const totalSeconds = Math.max(1, settings[modeDurationKey[mode]] * 60)
  const elapsedPercent = (1 - seconds / totalSeconds) * 100
  const progress =
    elapsedPercent <= 0 ? 0 : Math.max(1, Math.min(100, Math.ceil(elapsedPercent)))
  const hudDisplay = formatHudTimer(seconds)
  const largeDisplay = formatLargeTimer(seconds)
  const timerStatus =
    mode === 'focus'
      ? 'Focus Session - Focusing'
      : `${mode === 'shortBreak' ? 'Short Break' : 'Long Break'} - Break Time!`
  const activeGuideStep = focusGuideSteps[focusGuideStep]

  function updateModeDuration(nextMode: TimerMode, field: 'hours' | 'minutes', value: number) {
    const currentDuration = settings[modeDurationKey[nextMode]]
    const current = getHoursAndMinutes(currentDuration)
    const nextHours = field === 'hours' ? Math.max(0, Math.min(9, value || 0)) : current.hours
    const nextMinutes =
      field === 'minutes' ? Math.max(0, Math.min(59, value || 0)) : current.minutes
    const nextDuration = Math.max(1, nextHours * 60 + nextMinutes)

    onSettingsChange({
      ...settings,
      [modeDurationKey[nextMode]]: nextDuration,
    })
  }

  function handleTimerTabKeydown(event: KeyboardEvent<HTMLDivElement>, nextMode: TimerMode) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onModeChange(nextMode)
    }
  }

  return (
    <>
      <span className="timerDisplayMirror" data-testid="timer-display">
        {hudDisplay}
      </span>

      <section
        className="timerMenuContainer menuContainer"
        aria-label="Pomodoro timer"
        style={{ display: isRunning || !isMenuVisible ? 'none' : undefined }}
      >
        <div className="timerMenuTopRow">
          <button className="timerMenuChromeButton" type="button" title="Close Pomodoro" onClick={onCloseMenu}>
            <X aria-hidden="true" size={31} />
          </button>
          <h2>Pomodoro</h2>
          <button
            className="timerMenuChromeButton"
            type="button"
            title="Timer settings"
            onClick={onSettings}
          >
            <Settings aria-hidden="true" size={31} />
          </button>
        </div>

        <div className="timerTabWrapper" role="tablist" aria-label="Timer modes">
          {(Object.keys(modeLabels) as TimerMode[]).map((timerMode) => (
            <div
              key={timerMode}
              className={timerMode === mode ? 'timerTab selected' : 'timerTab'}
              role="tab"
              tabIndex={0}
              aria-selected={timerMode === mode}
              onClick={() => onModeChange(timerMode)}
              onKeyDown={(event) => handleTimerTabKeydown(event, timerMode)}
            >
              {modeLabels[timerMode]}
            </div>
          ))}
        </div>

        {(Object.keys(modeLabels) as TimerMode[]).map((timerMode) => {
          const duration = getHoursAndMinutes(settings[modeDurationKey[timerMode]])

          return (
            <div
              key={timerMode}
              className="timeInputRow"
              style={{ display: timerMode === mode ? 'flex' : 'none' }}
            >
              <div className="timeInputLabels" aria-hidden="true">
                <span>HR</span>
                <span>:</span>
                <span>MIN</span>
              </div>
              <input
                className="focus-time"
                type="number"
                min="0"
                value={String(duration.hours).padStart(2, '0')}
                aria-label={`${modeLabels[timerMode]} hours`}
                onChange={(event) =>
                  updateModeDuration(timerMode, 'hours', Number(event.target.value))
                }
              />
              <span className="timeInputSeparator" aria-hidden="true" />
              <input
                className="focus-time"
                type="number"
                min="0"
                max="59"
                value={String(duration.minutes).padStart(2, '0')}
                aria-label={`${modeLabels[timerMode]} minutes`}
                onChange={(event) =>
                  updateModeDuration(timerMode, 'minutes', Number(event.target.value))
                }
              />
            </div>
          )
        })}

        <button
          id="timerStyleBtnId"
          className="timerStyleBtn secondaryButton"
          type="button"
          onClick={() =>
            setTimerStyle((current) => (current === 'Spotlight' ? 'Minimalist' : 'Spotlight'))
          }
        >
          Mode: {timerStyle}
        </button>

        <button className="primaryButton startTimerButton" type="button" onClick={onToggle}>
          Start Timer
        </button>

        <p className="timerMenuFootnote">
          Not into pomodoro? Try our stopwatch/time-tracker with <b>Track</b>
        </p>
      </section>

      <div className="timersContainer">
        <div
          id="pomoParent"
          className="timerProgressWrapper"
          style={{ display: isRunning ? 'block' : 'none' }}
        >
          <div
            id="pomoLarge"
            className="containerLarge"
          >
            <div className="timerElementsWrapper">
              <p className="timerStatus">{timerStatus}</p>
              <p className="time-large" role="timer" aria-label={`${formatTimer(seconds)} remaining`}>
                {largeDisplay}
              </p>
              <div className="timerProgressRow">
                <div className="inner-bar-large">
                  <div
                    className="current-progress-large"
                    style={{ width: `${progress}%` } as CSSProperties}
                  />
                </div>
                <span id="currentProgress" className="percentage-large">
                  {progress}%
                </span>
              </div>
              <div className="timerProgressRow btnRow">
                <button className="timeOpsBtn" type="button" aria-label="Pause Timer" onClick={onToggle}>
                  {isRunning ? <Pause aria-hidden="true" size={28} /> : <Play aria-hidden="true" size={28} />}
                </button>
                <button className="timeOpsBtn" type="button" aria-label="Reset Timer" onClick={onReset}>
                  <RotateCcw aria-hidden="true" size={27} />
                </button>
                {activeSession ? (
                  <div className="activeSessionLive" role="region" aria-label="Active focus session">
                    <span>Active session</span>
                    <strong>{activeSession.title}</strong>
                    <p>
                      {activeSession.tag} · {activeSession.durationMinutes} min
                    </p>
                    <button className="timeOpsTextBtn" type="button" onClick={onCompleteSession}>
                      <Check aria-hidden="true" size={16} />
                      Complete Session
                    </button>
                    <button className="timeOpsTextBtn" type="button" onClick={onCancelSession}>
                      Cancel Session
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
          <div
            className="containerSmall"
            style={{ display: 'none' }}
          >
            <div className="notch">
              <div className="button-wrapper">
                <div className="expandedTitle">
                  <p id="timer-status-small" className="timerStatus title">
                    {modeLabels[mode]}
                  </p>
                  <p className="timeExpanded">{largeDisplay}</p>
                </div>
                <div className="timerProgressRow smallTimerOps">
                  <button className="timeOpsBtn pausePlayBtn" type="button" aria-label="Pause Timer" onClick={onToggle}>
                    {isRunning ? <Pause aria-hidden="true" size={24} /> : <Play aria-hidden="true" size={24} />}
                  </button>
                  <button className="timeOpsBtn" type="button" aria-label="Reset Timer" onClick={onReset}>
                    <RotateCcw aria-hidden="true" size={23} />
                  </button>
                </div>
              </div>
              <div className="timerProgressRow progress-bar-wrapper">
                <div className="inner-bar">
                  <div
                    className="current-progress"
                    style={{ width: `${progress}%` } as CSSProperties}
                  />
                </div>
                <span id="currentProgressSmall" className="percentage">
                  {progress}%
                </span>
              </div>
              <p className="time" role="timer" aria-label={`${formatTimer(seconds)} remaining`}>
                {largeDisplay}
              </p>
              {activeSession ? (
                <div className="activeSessionLive activeSessionLive--small" role="region" aria-label="Active focus session">
                  <strong>{activeSession.title}</strong>
                  <button className="timeOpsTextBtn" type="button" onClick={onCompleteSession}>
                    <Check aria-hidden="true" size={16} />
                    Complete Session
                  </button>
                  <button className="timeOpsTextBtn" type="button" onClick={onCancelSession}>
                    Cancel Session
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          <div id="trackLarge" className="containerLarge" aria-hidden="true">
            <p className="timerStatus">overtime:</p>
            <p className="time-large" />
            <div className="inner-bar-large">
              <div className="current-progress-large" style={{ width: '0%' }} />
            </div>
          </div>
        </div>
      </div>

      {showFocusGuide ? (
        <>
          <svg className="driver-overlay driver-overlay-animated" aria-hidden="true" />
          <div
            id="driver-popover-content"
            className="driver-popover"
            role="dialog"
            aria-labelledby="driver-popover-title"
            aria-describedby="driver-popover-description"
          >
            <header id="driver-popover-title" className="driver-popover-title">
              {activeGuideStep.title}
            </header>
            <div id="driver-popover-description" className="driver-popover-description">
              {activeGuideStep.description}
            </div>
            <footer className="driver-popover-footer">
              <span>{focusGuideStep + 1} of {focusGuideSteps.length}</span>
              <button
                type="button"
                disabled={focusGuideStep === 0}
                onClick={() => setFocusGuideStep((current) => Math.max(0, current - 1))}
              >
                ← Previous
              </button>
              <button
                type="button"
                disabled={focusGuideStep === focusGuideSteps.length - 1}
                onClick={() =>
                  setFocusGuideStep((current) =>
                    Math.min(focusGuideSteps.length - 1, current + 1),
                  )
                }
              >
                Next →
              </button>
            </footer>
          </div>
        </>
      ) : null}
    </>
  )
}
