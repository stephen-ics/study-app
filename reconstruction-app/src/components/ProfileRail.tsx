import { Plus } from 'lucide-react'

interface ProfileRailProps {
  onAddGoal: () => void
  onSignup: () => void
  onLogin: () => void
  onLoginToTrack: () => void
}

export function ProfileRail({
  onAddGoal,
  onSignup,
  onLogin,
  onLoginToTrack,
}: ProfileRailProps) {
  return (
    <aside className="topLeftContainer" aria-label="Workspace profile">
      <div className="topLeftContainer__auth">
        <button type="button" onClick={onSignup}>Sign Up</button>
        <button type="button" onClick={onLogin}>Login</button>
      </div>

      <button className="topLeftContainer__track" type="button" onClick={onLoginToTrack}>
        Login To Track
      </button>

      <div className="topLeftContainer__focus">
        <span>Today's Focus</span>
      </div>

      <button className="topLeftContainer__goal" type="button" onClick={onAddGoal}>
        <Plus aria-hidden="true" size={16} />
        Add Goal
      </button>
    </aside>
  )
}
