import { formatDate } from '../utils/dateUtils'

const BADGE_COLORS = {
  Push: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  Pull: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  Legs: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
  Rest: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
}

export default function WorkoutCard({ session }) {
  const badgeColor = BADGE_COLORS[session.dayType] || BADGE_COLORS.Rest
  const totalSets = session.exercises.reduce((sum, ex) => sum + ex.sets.length, 0)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badgeColor}`}>
            {session.dayType}
          </span>
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {formatDate(session.date)}
          </span>
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {session.exercises.length} exercises · {totalSets} sets
        </span>
      </div>
    </div>
  )
}
