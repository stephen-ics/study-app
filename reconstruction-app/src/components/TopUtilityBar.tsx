import { Bell, Bug, Flame, Maximize2, Moon, NotebookPen, Settings, Sun } from 'lucide-react'
import type { UserProfile } from '../types/models'

interface TopUtilityBarProps {
  user: UserProfile
  onSettings: () => void
  onNote: () => void
  onRemoveAds: () => void
  onReportIssue: () => void
  onFullscreen: () => void
}

export function TopUtilityBar({
  user,
  onSettings,
  onNote,
  onRemoveAds,
  onReportIssue,
  onFullscreen,
}: TopUtilityBarProps) {
  return (
    <header className="utilContainer utilBar">
      <div className="topbar__brand" aria-label="Workspace version">
        <span className="topbar__version">{user.version}</span>
        <span className="topbar__pill topbar__pill--chain">∞ 0</span>
        <span className="topbar__pill">1</span>
      </div>

      <div className="topbar__hud">
        <button className="utilBar__removeAds" type="button" onClick={onRemoveAds}>
          Remove Ads
        </button>
        <div className="topbar__resources" aria-label="Workspace resources">
          <span>
            <Sun aria-hidden="true" size={15} />
            0
          </span>
          <span>
            <Flame aria-hidden="true" size={15} />
            0
          </span>
          <span className="topbar__notice">
            <Bell aria-hidden="true" size={15} />
            <b>0</b>
          </span>
          <span>
            <Moon aria-hidden="true" size={15} />
          </span>
        </div>
        <div className="icon-group" aria-label="Workspace utilities">
          <button className="icon-button" type="button" title="Report issue" onClick={onReportIssue}>
            <Bug aria-hidden="true" size={18} />
          </button>
          <button className="icon-button" type="button" title="Notes" onClick={onNote}>
            <NotebookPen aria-hidden="true" size={18} />
          </button>
          <button className="icon-button" type="button" title="Full screen" onClick={onFullscreen}>
            <Maximize2 aria-hidden="true" size={18} />
          </button>
          <button className="icon-button" type="button" title="Settings" onClick={onSettings}>
            <Settings aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}
