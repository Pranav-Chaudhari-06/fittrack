import { formatDate } from '../utils/dateUtils'

export default function PRBadge({ exerciseName, weightKg, date }) {
  return (
    <div className="bg-purple-50 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800 rounded-xl p-3">
      <p className="font-semibold text-purple-900 dark:text-purple-200 text-sm truncate">{exerciseName}</p>
      <p className="text-purple-700 dark:text-purple-300 text-lg font-bold">PR: {weightKg} kg</p>
      <p className="text-purple-500 dark:text-purple-400 text-xs">{formatDate(date)}</p>
    </div>
  )
}
