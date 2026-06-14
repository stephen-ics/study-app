import { Check, History, Play, Settings, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { FocusEntry, FocusStats, FocusStatus, Tag } from '../types/models'

interface FocusPanelProps {
  entries: FocusEntry[]
  stats: FocusStats
  tags: Tag[]
  onAddGoal: () => void
  onNewSession: () => void
  onEditGoal: (entry: FocusEntry) => void
  onStatusChange: (entryId: string, status: FocusStatus) => void
  onSettings: () => void
  onHistory: () => void
  onCreateTag: () => void
  onEditTags: () => void
}

const sortLabels = [
  'Newest',
  'Oldest',
  'Recently Updated',
  'Least Recently Updated',
  'Name A-Z',
  'Name Z-A',
] as const

function capturedFocusCreatedLabel() {
  const now = new Date()
  const day = now.getDate()
  const month = now.toLocaleString('en-US', { month: 'short' })
  const year = String(now.getFullYear()).slice(-2)
  const time = now
    .toLocaleString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .replace(' ', '')

  return `${day} ${month} '${year} ${time}`
}

export function FocusPanel({
  entries,
  tags,
  onNewSession,
  onEditGoal,
  onStatusChange,
  onSettings,
  onHistory,
  onCreateTag,
  onEditTags,
}: FocusPanelProps) {
  const [filterOpen, setFilterOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('All Tags')
  const [selectedSort, setSelectedSort] = useState<(typeof sortLabels)[number]>('Newest')
  const editableEntry = entries.find((entry) => entry.status !== 'complete') ?? entries[0]

  return (
    <section
      id="trackWrapper"
      className="focus-panel live-focus-panel"
      aria-label="Today's Focus"
    >
      <div className="textWrapper">
        <h1 className="headerText">You’re</h1>
        <div className="textSmall">
          <button
            type="button"
            className="svgIcon focus-icon-button"
            aria-label="Focus settings"
            onClick={onSettings}
          >
            <Settings aria-hidden="true" size={25} strokeWidth={2} />
          </button>
          <button type="button" className="newSesshBtn newFocusSessionButton" onClick={onNewSession}>
            + New Focus Session
          </button>
          <button
            type="button"
            className="svgIcon focus-icon-button"
            aria-label="Focus history"
            onClick={onHistory}
          >
            <History aria-hidden="true" size={25} strokeWidth={2} />
          </button>
        </div>
        <div className="filterRow focus-filter-sort">
          <button
            type="button"
            className="focusDropdownButton filterButton"
            aria-expanded={filterOpen}
            onClick={() => {
              setFilterOpen((open) => !open)
              setSortOpen(false)
            }}
          >
            {selectedFilter === 'All Tags' ? 'Filter' : `Filter: ${selectedFilter}`}
          </button>
          <button
            type="button"
            className="focusDropdownButton filterButton"
            aria-expanded={sortOpen}
            onClick={() => {
              setSortOpen((open) => !open)
              setFilterOpen(false)
            }}
          >
            {selectedSort === 'Newest' ? 'Sort' : `Sort: ${selectedSort}`}
          </button>
        </div>
      </div>

      {filterOpen ? (
        <div className="focusDropdown focusDropdown--filter" role="menu" aria-label="Filter By Tags">
          <h3>Filter By Tags</h3>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setFilterOpen(false)
              onCreateTag()
            }}
          >
            add_circle
            Create New Tag
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setFilterOpen(false)
              onEditTags()
            }}
          >
            edit_square
            Edit Tags
          </button>
          {tags.map((tag) => (
            <button
              key={tag.id}
              type="button"
              role="menuitem"
              aria-checked={selectedFilter === tag.label}
              onClick={() => {
                setSelectedFilter(tag.label)
                setFilterOpen(false)
              }}
            >
              <span style={{ background: tag.color }} />
              {tag.label}
            </button>
          ))}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setSelectedFilter('All Tags')
              setFilterOpen(false)
            }}
          >
            Filter
          </button>
        </div>
      ) : null}

      {sortOpen ? (
        <div className="focusDropdown focusDropdown--sort" role="menu" aria-label="Sort By">
          <h3>Sort By</h3>
          {sortLabels.map((label) => (
            <button
              key={label}
              type="button"
              role="menuitem"
              aria-checked={selectedSort === label}
              onClick={() => {
                setSelectedSort(label)
                setSortOpen(false)
              }}
            >
              {label}
            </button>
          ))}
          <button type="button" role="menuitem" onClick={() => setSortOpen(false)}>
            Sort
          </button>
        </div>
      ) : null}

      <div className="focusItemsWrapper focus-live-empty-card">
        <p>Create focus sessions to track your tasks</p>
        <div className="focus-live-session">
          <div className="focus-live-session__copy">
            <strong>[ ONGOING ] <span>Focus: 0 Mins | Est: 5 Mins</span></strong>
            <span>Created: {capturedFocusCreatedLabel()}</span>
            <span className="focus-live-chip">Auto-archive: Off</span>
          </div>
          <div className="focus-live-session__actions" aria-hidden="true">
            <Check size={25} strokeWidth={2.2} />
            <Play size={25} strokeWidth={2.2} />
            <Trash2 size={25} strokeWidth={2.2} />
          </div>
        </div>
      </div>

      {editableEntry ? (
        <div className="focus-shadow-actions" aria-hidden="true">
          <button type="button" tabIndex={-1} onClick={() => onEditGoal(editableEntry)} />
          <button
            type="button"
            tabIndex={-1}
            onClick={() => onStatusChange(editableEntry.id, 'complete')}
          />
        </div>
      ) : null}
    </section>
  )
}
