const BADGE_COLORS = {
  Push: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  Pull: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  Legs: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
  Rest: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
}

export default function DayPlanCard({ dayType, exercises, restNote }) {
  const badgeColor = BADGE_COLORS[dayType] || BADGE_COLORS.Rest

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2 mb-3">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${badgeColor}`}>
          {dayType}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {exercises.length > 0 ? `${exercises.length} exercises` : 'Recovery day'}
        </span>
      </div>

      {dayType === 'Rest' ? (
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
          <p className="text-sm">{restNote || 'Take it easy today.'}</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {exercises.map((ex, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className="text-gray-400 dark:text-gray-500 font-mono w-5 text-right shrink-0">{i + 1}.</span>
              <div>
                <span className="font-medium text-gray-900 dark:text-white">{ex.name}</span>
                <span className="text-gray-500 dark:text-gray-400 ml-2">
                  {ex.sets} × {ex.reps}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
