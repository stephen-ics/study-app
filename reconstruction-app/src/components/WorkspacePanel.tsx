import {
  BarChart4,
  Bird,
  Bookmark,
  Bug,
  CloudRain,
  Coffee,
  Diamond,
  Flame,
  Heart,
  ImagePlus,
  Keyboard,
  Landmark,
  Music,
  PawPrint,
  Play,
  PlusCircle,
  Star,
  Swords,
  Trees,
  Tv,
  Waves,
  X,
} from 'lucide-react'
import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import type {
  AmbienceAnimation,
  AmbienceChannel,
  DockPanel,
  MusicTrack,
  ThemeMode,
  ThemeOption,
} from '../types/models'

interface WorkspacePanelProps {
  activePanel: Extract<DockPanel, 'theme' | 'ambience' | 'music'>
  themes: ThemeOption[]
  selectedThemeId: string
  selectedThemeMode: ThemeMode
  ambienceChannels: AmbienceChannel[]
  selectedAnimation: AmbienceAnimation
  musicTracks: MusicTrack[]
  selectedMusicId: string
  onThemeModeChange: (mode: ThemeMode) => void
  onThemeSelect: (theme: ThemeOption) => void
  onAmbienceChange: (channelId: string, changes: Partial<AmbienceChannel>) => void
  onAnimationChange: (animation: AmbienceAnimation) => void
  onAmbienceRestore: () => void
  onMusicSelect: (track: MusicTrack) => void
  onClosePanel: () => void
  onMusicFeedback: () => void
}

const staticThemeCategories = [
  { Icon: ImagePlus, label: 'Custom' },
  { Icon: Star, label: 'Exclusive' },
  { Icon: PawPrint, label: 'Animal' },
  { Icon: Swords, label: 'Anime' },
  { Icon: Coffee, label: 'Cafe' },
  { Icon: Landmark, label: 'City' },
  { Icon: Trees, label: 'Nature' },
] as Array<{ Icon: LucideIcon; label: string }>

const liveThemeCategories = [
  { Icon: Music, label: 'Video Sound' },
  { Icon: ImagePlus, label: 'Custom' },
  { Icon: Diamond, label: 'Exclusive' },
  { Icon: Trees, label: 'Chill' },
  { Icon: Bookmark, label: 'Focus' },
  { Icon: Swords, label: 'Anime' },
  { Icon: PawPrint, label: 'Pets' },
  { Icon: Star, label: 'Kpop' },
  { Icon: Landmark, label: 'City' },
  { Icon: Tv, label: 'Game' },
] as Array<{ Icon: LucideIcon; label: string }>

const soundIconMap: Record<string, LucideIcon> = {
  birds: Bird,
  cafe: Coffee,
  campfire: Flame,
  crickets: Bug,
  keyboard: Keyboard,
  rain: CloudRain,
  singingBowl: Music,
  thunder: CloudRain,
  waves: Waves,
  whiteNoise: Tv,
  windChimes: BarChart4,
}

const ambienceAnimations: Array<{ id: AmbienceAnimation; label: string }> = [
  { id: 'rain', label: 'Rain 💦' },
  { id: 'snow', label: 'Snow ❄' },
]

const livePlaylists = [
  ['Late night lofi 🎷', 'Made for revision and work'],
  ['Kdrama OSTs 🎴', 'Saranghaeyo 🫰'],
  ['Japanese Chill Core 🍵', '🤖'],
  ['Dark Academia ✒️', 'The Subtleties of Life'],
  ['C-POP 🎤', 'Karaoke anyone?'],
  ['Chill Work & Study ☕', 'Best served in solitude on chill nights'],
  ['Calm Tides 🌚', 'Emo Songs. Yes.'],
  ['Christmas Study Music ❄️', 'Soft christmas instrumentals'],
  ['Christmas Sing Along 🎅', 'Christmas classics for cold nights of solace'],
] as const

const musicSideIcons = [X, Heart, Bookmark, Diamond, PlusCircle] as const

export function WorkspacePanel({
  activePanel,
  themes,
  selectedThemeId,
  selectedThemeMode,
  ambienceChannels,
  selectedAnimation,
  musicTracks,
  selectedMusicId,
  onThemeModeChange,
  onThemeSelect,
  onAmbienceChange,
  onAnimationChange,
  onAmbienceRestore,
  onMusicSelect,
  onClosePanel,
  onMusicFeedback,
}: WorkspacePanelProps) {
  const [ambienceTab, setAmbienceTab] = useState<'sound' | 'anim'>('sound')
  const [themeCategory, setThemeCategory] = useState('')
  const [musicSource, setMusicSource] = useState<'spotify' | 'soundcloud'>('spotify')
  const selectedTheme = themes.find((theme) => theme.id === selectedThemeId) ?? themes[0]
  const selectedTrack = musicTracks.find((track) => track.id === selectedMusicId) ?? musicTracks[0]
  const themeCategories =
    selectedThemeMode === 'static' ? staticThemeCategories : liveThemeCategories
  const modeThemes = themes.filter((theme) => theme.mode === selectedThemeMode)
  const visibleThemes = themeCategory
    ? modeThemes.filter((theme) => theme.category === themeCategory)
    : modeThemes
  const themeCards = visibleThemes.length > 0 ? visibleThemes : modeThemes
  const hasEnabledAmbience = ambienceChannels.some(
    (channel) => channel.enabled && channel.volume > 0,
  )

  function changeThemeMode(mode: ThemeMode) {
    setThemeCategory('')
    onThemeModeChange(mode)
  }

  if (activePanel === 'theme') {
    return (
      <div className="live-background-panel">
        <button
          className="background-close"
          type="button"
          aria-label="Close background themes"
          onClick={onClosePanel}
        >
          <X aria-hidden="true" size={22} strokeWidth={2.4} />
        </button>
        <div className="background-tabs" role="tablist" aria-label="Background theme mode">
          <button
            className={selectedThemeMode === 'static' ? 'selected' : ''}
            type="button"
            role="tab"
            aria-selected={selectedThemeMode === 'static'}
            onClick={() => changeThemeMode('static')}
          >
            <ImagePlus aria-hidden="true" size={14} />
            Static Themes
          </button>
          <button
            className={selectedThemeMode === 'live' ? 'selected' : ''}
            type="button"
            role="tab"
            aria-selected={selectedThemeMode === 'live'}
            onClick={() => changeThemeMode('live')}
          >
            <Play aria-hidden="true" size={14} />
            Live Themes
          </button>
        </div>
        <h2>{selectedThemeMode === 'static' ? 'Background Themes' : 'Youtube Live Themes'}</h2>
        <div className="background-category-row" aria-label="Theme categories">
          {themeCategories.map(({ Icon, label }) => (
            <button
              key={label}
              className={themeCategory === label ? 'selectedCategory' : ''}
              type="button"
              aria-pressed={themeCategory === label}
              onClick={() => setThemeCategory((current) => (current === label ? '' : label))}
            >
              <Icon aria-hidden="true" size={31} strokeWidth={2.1} />
              {label}
            </button>
          ))}
        </div>
        <div className="limited-heading">
          {selectedThemeMode === 'static' ? 'Limited Time Specials 💫' : 'Summer Special ☀️'}
        </div>
        <div className="background-theme-grid">
          {themeCards.map((theme) => {
            const isSelected = selectedTheme?.id === theme.id

            return (
              <button
                key={theme.id}
                className={isSelected ? 'selectedTheme' : ''}
                type="button"
                onClick={() => onThemeSelect(theme)}
              >
                <img src={theme.imageUrl} alt="" />
                <span>{theme.kind}</span>
                <strong>{theme.name}</strong>
                {theme.byline ? <small>{theme.byline}</small> : null}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  if (activePanel === 'ambience') {
    return (
      <div className="live-ambience-panel">
        <div className="tabMenu ambience-tabs" role="tablist" aria-label="Ambience mode">
          <button
            className={ambienceTab === 'sound' ? 'tabBtn selected' : 'tabBtn'}
            type="button"
            role="tab"
            aria-selected={ambienceTab === 'sound'}
            onClick={() => setAmbienceTab('sound')}
          >
            Sounds
          </button>
          <button
            className={ambienceTab === 'anim' ? 'tabBtn selected' : 'tabBtn'}
            type="button"
            role="tab"
            aria-selected={ambienceTab === 'anim'}
            onClick={() => setAmbienceTab('anim')}
          >
            Animations
          </button>
        </div>
        <div
          className="tabContentWrapper ambienceContentWrapper"
          style={{ display: ambienceTab === 'sound' ? undefined : 'none' }}
        >
          <div className="soundControlContainer">
            <div className="titleRow">
              <h2 className="menuTitle">Sounds</h2>
              <button
                className="ambiencePlayButton"
                type="button"
                aria-label={hasEnabledAmbience ? 'Pause ambience sounds' : 'Play ambience sounds'}
                onClick={() => {
                  if (!hasEnabledAmbience) {
                    onAmbienceRestore()
                    return
                  }

                  ambienceChannels.forEach((channel) =>
                    onAmbienceChange(channel.id, { enabled: false }),
                  )
                }}
              >
                <Play className="controlIcon" aria-hidden="true" size={27} strokeWidth={2.2} />
              </button>
            </div>
            <div className="soundsContainer ambience-sound-grid">
              {ambienceChannels.map((channel) => {
                const Icon = soundIconMap[channel.id] ?? CloudRain
                const label = channel.label.toLowerCase()
                const isEnabled = channel.enabled && channel.volume > 0
                const buttonClassName = [
                  'soundInput',
                  isEnabled ? 'selectedSound' : 'disabledSoundInput',
                ]
                  .filter(Boolean)
                  .join(' ')

                return (
                  <button
                    key={label}
                    className={buttonClassName}
                    type="button"
                    aria-label={label}
                    onClick={() => {
                      onAmbienceChange(channel.id, {
                        enabled: !isEnabled,
                        volume: isEnabled ? channel.volume : Math.max(channel.volume, 36),
                      })
                    }}
                  >
                    <span className="soundLabelIcon">
                      <span className="soundLabel">{label}</span>
                      <Icon className="soundIcon" aria-hidden="true" size={28} strokeWidth={2.1} />
                    </span>
                    <span className="field">
                      <input
                        className="rangeInput"
                        type="range"
                        min="0"
                        max="100"
                        value={isEnabled ? channel.volume : 0}
                        aria-label={`${label} volume`}
                        onClick={(event) => event.stopPropagation()}
                        onChange={(event) =>
                          onAmbienceChange(channel.id, {
                            enabled: Number(event.currentTarget.value) > 0,
                            volume: Number(event.currentTarget.value),
                          })
                        }
                      />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        <div
          className="animControlContainer ambience-animation-row"
          style={{ display: ambienceTab === 'anim' ? 'flex' : 'none' }}
        >
          <h2 className="title">Animations</h2>
          {ambienceAnimations.map((animation) => (
            <button
              key={animation.id}
              className={selectedAnimation === animation.id ? 'selectedAnimation' : ''}
              type="button"
              aria-pressed={selectedAnimation === animation.id}
              onClick={() => onAnimationChange(animation.id)}
            >
              {animation.label}
            </button>
          ))}
          <button className="resetButton" type="button" onClick={onAmbienceRestore}>
            Reset All
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="live-music-panel">
      <div className="music-side-rail" aria-hidden="true">
        {musicSideIcons.map((Icon, index) => (
          <Icon key={index} size={18} strokeWidth={index === 0 ? 2.4 : 2.1} />
        ))}
      </div>
      <div className="music-source-tabs" role="tablist" aria-label="Music source">
        <button
          className={musicSource === 'spotify' ? 'selected' : ''}
          type="button"
          role="tab"
          aria-selected={musicSource === 'spotify'}
          onClick={() => setMusicSource('spotify')}
        >
          Spotify
        </button>
        <button
          className={musicSource === 'soundcloud' ? 'selected' : ''}
          type="button"
          role="tab"
          aria-selected={musicSource === 'soundcloud'}
          onClick={() => setMusicSource('soundcloud')}
        >
          Soundcloud
        </button>
      </div>
      {selectedTrack ? (
        <button className="music-featured" type="button" onClick={() => onMusicSelect(selectedTrack)}>
          <img src={selectedTrack.coverUrl} alt="" />
          <span>FEATURING</span>
          <strong>Late Night Lofi</strong>
          <small>by WonderSpace</small>
        </button>
      ) : null}
      <div className="music-playlist-list">
        {livePlaylists.map(([title, subtitle], index) => {
          const track = musicTracks[index % musicTracks.length] ?? selectedTrack
          if (!track) {
            return null
          }
          const isSelected = track?.id === selectedTrack?.id

          return (
            <button
              key={title}
              className={isSelected ? 'selectedPlaylist' : ''}
              type="button"
              onClick={() => onMusicSelect(track)}
            >
              <img src={track.coverUrl} alt="" />
              <strong>{title}</strong>
              <span>{subtitle}</span>
            </button>
          )
        })}
      </div>
      <button className="music-feedback" type="button" onClick={onMusicFeedback}>
        Feedback
      </button>
    </div>
  )
}
