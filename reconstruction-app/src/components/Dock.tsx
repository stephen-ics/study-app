import {
  BarChart3,
  BookOpen,
  CloudRain,
  ImageIcon,
  ListTodo,
  Music,
  Target,
  Timer,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { dockPanels } from '../fixtures/appData'
import type { DockPanel } from '../types/models'

const dockIds = {
  theme: 'bgCol',
  ambience: 'aniCol',
  music: 'musicCol',
  pomo: 'pomoCol',
  focus: 'focusCol',
  todo: 'taskCol',
  stats: 'statsCol',
  journal: 'journalCol',
} satisfies Record<DockPanel, string>

const dockIcons = {
  theme: ImageIcon,
  ambience: CloudRain,
  music: Music,
  pomo: Timer,
  focus: Target,
  todo: ListTodo,
  stats: BarChart3,
  journal: BookOpen,
} satisfies Record<DockPanel, typeof ImageIcon>

interface DockProps {
  activePanel: DockPanel
  selectedPanel?: DockPanel | null
  onPanelChange: (panel: DockPanel) => void
}

export function Dock({ activePanel, selectedPanel = activePanel, onPanelChange }: DockProps) {
  const [isDockExpanded, setIsDockExpanded] = useState(() =>
    window.matchMedia('(max-width: 620px)').matches,
  )
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 620px)')
    const handleChange = () => setIsDockExpanded(mediaQuery.matches)

    handleChange()
    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const dockClassName = [
    'dock menuBarWrapper',
    isDockExpanded || hoveredIndex != null ? 'dock-expanded' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <nav
      className={dockClassName}
      aria-label="Workspace dock"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {dockPanels.map((item, index) => {
        const Icon = dockIcons[item.id]
        const itemClassName = [
          'dockItem',
          item.id === selectedPanel ? 'selected' : '',
          hoveredIndex === index ? 'dockItem--hovered' : '',
          hoveredIndex != null && Math.abs(hoveredIndex - index) === 1 ? 'dockItem--neighbor' : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <button
            key={item.id}
            id={dockIds[item.id]}
            className={itemClassName}
            type="button"
            aria-label={item.label}
            title={item.label}
            onMouseEnter={() => setHoveredIndex(index)}
            onFocus={() => setHoveredIndex(index)}
            onBlur={() => setHoveredIndex(null)}
            onClick={() => onPanelChange(item.id)}
          >
            <Icon aria-hidden="true" size={20} />
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
