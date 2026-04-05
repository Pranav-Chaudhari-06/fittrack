export default function SetRow({ setIndex, reps, weightKg, done, onChange, onRemove }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-400 dark:text-gray-500 w-6 text-right shrink-0">
        S{setIndex + 1}
      </span>

      <label className="sr-only" htmlFor={`reps-${setIndex}`}>Reps</label>
      <input
        id={`reps-${setIndex}`}
        type="number"
        inputMode="numeric"
        placeholder="Reps"
        value={reps || ''}
        onChange={e => onChange({ reps: parseInt(e.target.value) || 0, weightKg, done })}
        className="w-20 px-2 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm text-center min-h-[44px]"
      />

      <span className="text-xs text-gray-400 dark:text-gray-500">×</span>

      <label className="sr-only" htmlFor={`weight-${setIndex}`}>Weight (kg)</label>
      <input
        id={`weight-${setIndex}`}
        type="number"
        inputMode="decimal"
        step="0.5"
        placeholder="kg"
        value={weightKg || ''}
        onChange={e => onChange({ reps, weightKg: parseFloat(e.target.value) || 0, done })}
        className="w-20 px-2 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm text-center min-h-[44px]"
      />
      <span className="text-xs text-gray-400 dark:text-gray-500">kg</span>

      <label className="flex items-center gap-1 cursor-pointer ml-auto">
        <input
          type="checkbox"
          checked={done}
          onChange={e => onChange({ reps, weightKg, done: e.target.checked })}
          className="w-5 h-5 rounded accent-blue-600"
        />
        <span className="sr-only">Done</span>
      </label>

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-400 p-1 min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Remove set"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}
