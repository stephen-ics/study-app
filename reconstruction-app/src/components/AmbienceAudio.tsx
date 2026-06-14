import { useEffect, useRef } from 'react'
import type { AmbienceChannel } from '../types/models'

interface AmbienceAudioProps {
  channels: AmbienceChannel[]
}

function clampVolume(volume: number) {
  return Math.max(0, Math.min(1, volume / 100))
}

export function AmbienceAudio({ channels }: AmbienceAudioProps) {
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({})

  useEffect(() => {
    channels.forEach((channel) => {
      const audio = audioRefs.current[channel.id]
      if (!audio) {
        return
      }

      audio.volume = clampVolume(channel.volume)

      if (channel.enabled && channel.volume > 0) {
        audio.play().catch(() => {
          // Browsers may require a user gesture before ambience starts.
        })
        return
      }

      audio.pause()
    })
  }, [channels])

  return (
    <div className="ambience-audio" data-testid="ambience-audio" aria-hidden="true">
      {channels.map((channel) =>
        channel.audioUrl ? (
          <audio
            key={channel.id}
            ref={(element) => {
              audioRefs.current[channel.id] = element
            }}
            data-sound={channel.id}
            loop
            preload="auto"
            src={channel.audioUrl}
          />
        ) : null,
      )}
    </div>
  )
}
