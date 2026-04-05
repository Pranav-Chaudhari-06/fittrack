import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { WEEKLY_PLAN } from '../data/workoutPlan'
import { WEIGHT_GUIDE } from '../data/weightGuide'
import { getSessions, saveSession } from '../utils/storage'
import { getDayIndex, todayStr } from '../utils/dateUtils'
import { getOverloadSuggestion } from '../utils/progressCalc'
import ExerciseLogger from '../components/ExerciseLogger'
import Toast from '../components/Toast'

const DAY_TYPES = ['Push', 'Pull', 'Legs', 'Other']

function buildExercisesFromPlan(plan, sessions) {
  return plan.exercises.map(ex => {
    const suggestion = getOverloadSuggestion(sessions, ex.name, ex.reps)
    const guide = WEIGHT_GUIDE[ex.name]
    const startWeight = suggestion?.lastWeightKg || guide?.startMin || 0
    return {
      name: ex.name,
      targetReps: ex.reps,
      sets: Array.from({ length: ex.sets }, () => ({
        reps: ex.reps,
        weightKg: startWeight,
        done: false,
      })),
    }
  })
}

export default function LogWorkout() {
  const navigate = useNavigate()
  const sessions = getSessions()
  const dayIndex = getDayIndex()
  const todayPlan = WEEKLY_PLAN[dayIndex]

  const [dayType, setDayType] = useState(todayPlan.dayType === 'Rest' ? 'Other' : todayPlan.dayType)
  const [exercises, setExercises] = useState(() => buildExercisesFromPlan(todayPlan, sessions))
  const [notes, setNotes] = useState('')
  const [duration, setDuration] = useState('')
  const [saving, setSaving] = useState(false)
  const [addingExercise, setAddingExercise] = useState(false)
  const [newExerciseName, setNewExerciseName] = useState('')
  const [toast, setToast] = useState(null)
  const isRestDay = todayPlan.dayType === 'Rest'

  function handleExerciseChange(idx, updated) {
    setExercises(prev => prev.map((ex, i) => (i === idx ? updated : ex)))
  }

  function handleRemoveExercise(idx) {
    setExercises(prev => prev.filter((_, i) => i !== idx))
  }

  function handleAddExercise() {
    const name = newExerciseName.trim()
    if (!name) return
    setExercises(prev => [
      ...prev,
      {
        name,
        targetReps: 12,
        sets: [{ reps: 12, weightKg: 0, done: false }],
      },
    ])
    setNewExerciseName('')
    setAddingExercise(false)
  }

  function handleSave() {
    // Validate: at least 1 exercise with 1 set that has reps > 0 and weight > 0
    const hasValidSet = exercises.some(ex =>
      ex.sets.some(s => s.reps > 0 && s.weightKg > 0)
    )
    if (!hasValidSet) {
      alert('Log at least 1 exercise with reps and weight filled in.')
      return
    }

    setSaving(true)

    const session = {
      id: new Date().toISOString(),
      date: todayStr(),
      dayType,
      durationMinutes: duration ? parseInt(duration) : null,
      notes: notes.trim() || null,
      exercises: exercises
        .filter(ex => ex.sets.some(s => s.reps > 0 && s.weightKg > 0))
        .map(ex => ({
          name: ex.name,
          sets: ex.sets
            .filter(s => s.reps > 0 && s.weightKg > 0)
            .map(s => ({ reps: s.reps, weightKg: s.weightKg })),
        })),
    }

    saveSession(session)
    setToast('Session saved!')
    setTimeout(() => navigate('/history'), 1200)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Log Workout</h1>

      {/* Rest day warning */}
      {isRestDay && (
        <div className="flex items-start gap-2 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p>Today is a rest day. You can still log a workout if you want!</p>
        </div>
      )}

      {/* Day type selector */}
      <div className="flex gap-2 flex-wrap">
        {DAY_TYPES.map(type => (
          <button
            key={type}
            type="button"
            onClick={() => setDayType(type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px] ${
              dayType === type
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Exercise loggers */}
      <div className="space-y-4">
        {exercises.map((ex, i) => (
          <ExerciseLogger
            key={`${ex.name}-${i}`}
            exercise={ex}
            targetReps={ex.targetReps}
            suggestion={getOverloadSuggestion(sessions, ex.name, ex.targetReps)}
            onChange={updated => handleExerciseChange(i, updated)}
            onRemove={() => handleRemoveExercise(i)}
          />
        ))}
      </div>

      {/* Add exercise */}
      {addingExercise ? (
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="new-exercise">Exercise name</label>
          <input
            id="new-exercise"
            type="text"
            value={newExerciseName}
            onChange={e => setNewExerciseName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAddExercise()}
            placeholder="Exercise name"
            className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm min-h-[44px]"
            autoFocus
          />
          <button
            type="button"
            onClick={handleAddExercise}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 min-h-[44px]"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => { setAddingExercise(false); setNewExerciseName('') }}
            className="px-3 py-2 rounded-lg text-gray-500 dark:text-gray-400 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 min-h-[44px]"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAddingExercise(true)}
          className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 text-sm font-medium hover:border-blue-400 hover:text-blue-500 transition-colors min-h-[44px]"
        >
          + Add Exercise
        </button>
      )}

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="How did it feel?"
          rows={3}
          className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
        />
      </div>

      {/* Duration */}
      <div>
        <label htmlFor="duration" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Duration (minutes, optional)
        </label>
        <input
          id="duration"
          type="number"
          inputMode="numeric"
          value={duration}
          onChange={e => setDuration(e.target.value)}
          placeholder="e.g. 55"
          className="w-32 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm min-h-[44px]"
        />
      </div>

      {/* Save */}
      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        className="w-full py-3 rounded-xl font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-50 transition-colors min-h-[44px]"
      >
        {saving ? 'Saving...' : 'Save Session'}
      </button>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
