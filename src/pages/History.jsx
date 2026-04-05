import { useState } from 'react'
import { getSessions, deleteSession } from '../utils/storage'
import { formatDate } from '../utils/dateUtils'

const FILTERS = ['All', 'Push', 'Pull', 'Legs']

const BADGE_COLORS = {
  Push: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  Pull: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  Legs: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
  Other: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
}

export default function History() {
  const [sessions, setSessions] = useState(getSessions)
  const [filter, setFilter] = useState('All')
  const [expandedId, setExpandedId] = useState(null)

  const filtered = [...sessions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter(s => filter === 'All' || s.dayType === filter)

  function handleDelete(id) {
    if (!window.confirm('Delete this session?')) return
    deleteSession(id)
    setSessions(getSessions())
    if (expandedId === id) setExpandedId(null)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">History</h1>

      {/* Filter pills */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[44px] ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Session list */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map(session => {
            const isExpanded = expandedId === session.id
            const totalSets = session.exercises.reduce((sum, ex) => sum + ex.sets.length, 0)
            const badgeColor = BADGE_COLORS[session.dayType] || BADGE_COLORS.Other

            return (
              <div
                key={session.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                {/* Summary row */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : session.id)}
                  className="w-full flex items-center justify-between p-4 text-left min-h-[44px]"
                >
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badgeColor}`}>
                      {session.dayType}
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatDate(session.date)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {session.exercises.length} exercises · {totalSets} sets
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-4 w-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Expanded detail */}
                {isExpanded && (
                  <div className="px-4 pb-4 space-y-4 border-t border-gray-100 dark:border-gray-700">
                    {/* Exercises */}
                    {session.exercises.map((ex, i) => (
                      <div key={i} className="pt-3">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">{ex.name}</h3>
                        <div className="space-y-1">
                          {ex.sets.map((set, j) => (
                            <div key={j} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <span className="text-xs text-gray-400 dark:text-gray-500 w-6 text-right">S{j + 1}</span>
                              <span>{set.reps} reps</span>
                              <span>×</span>
                              <span>{set.weightKg} kg</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    {/* Notes & duration */}
                    {session.notes && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                        "{session.notes}"
                      </p>
                    )}
                    {session.durationMinutes && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Duration: {session.durationMinutes} min
                      </p>
                    )}

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => handleDelete(session.id)}
                      className="text-sm text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium min-h-[44px]"
                    >
                      Delete Session
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            {filter === 'All'
              ? 'No sessions logged yet. Go log your first workout!'
              : `No ${filter} sessions found.`
            }
          </p>
        </div>
      )}
    </div>
  )
}
