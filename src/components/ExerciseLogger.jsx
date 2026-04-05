import { WEIGHT_GUIDE } from '../data/weightGuide'
import SetRow from './SetRow'

export default function ExerciseLogger({ exercise, suggestion, targetReps, onChange, onRemove }) {
  const guide = WEIGHT_GUIDE[exercise.name]

  function handleSetChange(setIdx, data) {
    const newSets = exercise.sets.map((s, i) => (i === setIdx ? data : s))
    onChange({ ...exercise, sets: newSets })
  }

  function handleRemoveSet(setIdx) {
    const newSets = exercise.sets.filter((_, i) => i !== setIdx)
    onChange({ ...exercise, sets: newSets })
  }

  function handleAddSet() {
    const lastSet = exercise.sets[exercise.sets.length - 1]
    const newSet = {
      reps: targetReps || lastSet?.reps || 12,
      weightKg: suggestion?.lastWeightKg || lastSet?.weightKg || 0,
      done: false,
    }
    onChange({ ...exercise, sets: [...exercise.sets, newSet] })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900 dark:text-white">{exercise.name}</h3>
        <button
          type="button"
          onClick={onRemove}
          className="text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-400 text-xs px-2 py-1"
        >
          Remove
        </button>
      </div>

      {/* Suggestion banner */}
      {suggestion ? (
        <div className={`text-sm px-3 py-2 rounded-lg mb-3 ${
          suggestion.allSetsDone
            ? 'bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-300'
            : 'bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
        }`}>
          {suggestion.allSetsDone
            ? `Last time: ${suggestion.lastWeightKg} kg — try ${suggestion.suggestedWeightKg} kg today ↑`
            : `Last time: ${suggestion.lastWeightKg} kg — finish all reps first`
          }
        </div>
      ) : guide ? (
        <div className="text-sm px-3 py-2 rounded-lg mb-3 bg-gray-50 text-gray-600 dark:bg-gray-700 dark:text-gray-400">
          Start range: {guide.startMin}–{guide.startMax} kg
        </div>
      ) : null}

      {/* Sets */}
      <div className="space-y-2">
        {exercise.sets.map((set, i) => (
          <SetRow
            key={i}
            setIndex={i}
            reps={set.reps}
            weightKg={set.weightKg}
            done={set.done}
            onChange={data => handleSetChange(i, data)}
            onRemove={exercise.sets.length > 1 ? () => handleRemoveSet(i) : null}
          />
        ))}
      </div>

      {/* Add set */}
      <button
        type="button"
        onClick={handleAddSet}
        className="mt-3 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
      >
        + Add Set
      </button>
    </div>
  )
}
