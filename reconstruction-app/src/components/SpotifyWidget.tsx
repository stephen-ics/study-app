interface SpotifyWidgetProps {
  track: {
    title: string
    artist: string
    coverUrl: string
    durationLabel: string
  }
  isPlaying: boolean
  volume: number
  progress: number
  onToggle: () => void
  onNext: () => void
  onVolumeChange: (volume: number) => void
}

export function SpotifyWidget({
  onToggle,
}: SpotifyWidgetProps) {
  return (
    <aside
      className="draggable resizable vdr fade-enter-active fade-enter-to"
      aria-label="Spotify player"
      style={{ transform: 'translate(0px, 70px)', width: 285, height: 130 }}
    >
      <button className="spotify-live-shell" type="button" onClick={onToggle}>
        Spotify
      </button>
    </aside>
  )
}
