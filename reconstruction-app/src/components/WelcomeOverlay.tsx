import { Sparkles } from 'lucide-react'
import type { UserProfile } from '../types/models'

interface WelcomeOverlayProps {
  user: UserProfile
  onEnter: () => void
}

export function WelcomeOverlay({ user, onEnter }: WelcomeOverlayProps) {
  return (
    <section className="welcome-overlay" aria-label="Workspace welcome">
      <div className="welcome-card">
        <span className="welcome-card__version">{user.version}</span>
        <p>{user.greeting}</p>
        <h1>{user.displayName}</h1>
        <button className="primary-action" type="button" onClick={onEnter}>
          <Sparkles aria-hidden="true" size={18} />
          Enter Workspace
        </button>
      </div>
    </section>
  )
}
