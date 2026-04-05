import { WEIGHT_GUIDE } from '../data/weightGuide'

export function getLastSessionForExercise(sessions, exerciseName) {
  for (let i = sessions.length - 1; i >= 0; i--) {
    const ex = sessions[i].exercises.find(e => e.name === exerciseName)
    if (ex) return { session: sessions[i], exercise: ex }
  }
  return null
}

export function getOverloadSuggestion(sessions, exerciseName, targetReps) {
  const last = getLastSessionForExercise(sessions, exerciseName)
  if (!last) return null
  const { exercise } = last
  const allSetsDone = exercise.sets.every(s => s.reps >= targetReps)
  const lastWeight = Math.max(...exercise.sets.map(s => s.weightKg))
  const guide = WEIGHT_GUIDE[exerciseName]
  const increment = guide?.type === 'compound' ? 2 : 1
  return {
    lastWeightKg: lastWeight,
    lastDate: last.session.date,
    allSetsDone,
    suggestion: allSetsDone ? 'increase' : 'maintain',
    suggestedWeightKg: allSetsDone ? lastWeight + increment : lastWeight,
  }
}

export function getPersonalRecords(sessions) {
  const prs = {}
  for (const session of sessions) {
    for (const ex of session.exercises) {
      const maxWeight = Math.max(...ex.sets.map(s => s.weightKg))
      if (!prs[ex.name] || maxWeight > prs[ex.name].weightKg) {
        prs[ex.name] = { weightKg: maxWeight, date: session.date }
      }
    }
  }
  return prs
}

export function getTotalVolume(sessions) {
  return sessions.reduce((total, s) =>
    total + s.exercises.reduce((exTotal, ex) =>
      exTotal + ex.sets.reduce((setTotal, set) =>
        setTotal + (set.reps * set.weightKg), 0), 0), 0)
}

export function getCurrentStreak(sessions) {
  if (!sessions.length) return 0
  const sorted = [...sessions].sort((a, b) => b.date.localeCompare(a.date))
  let streak = 0
  let current = new Date()
  for (const s of sorted) {
    const d = new Date(s.date)
    const diff = Math.round((current - d) / 86400000)
    if (diff > 1) break
    streak++
    current = d
  }
  return streak
}
