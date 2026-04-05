import { useState } from 'react'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { getSessions, getBodyweight } from '../utils/storage'
import { formatDate } from '../utils/dateUtils'
import { getPersonalRecords, getTotalVolume, getCurrentStreak } from '../utils/progressCalc'
import ProgressChart from '../components/ProgressChart'
import PRBadge from '../components/PRBadge'

function BodyweightChart({ data }) {
  if (data.length < 2) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400 py-8 text-center">
        Need at least 2 entries to chart.
      </p>
    )
  }

  const chartData = [...data]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(e => ({ date: e.date, label: formatDate(e.date), value: e.weightKg }))

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
        <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#9ca3af" />
        <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" width={40} domain={['dataMin - 1', 'dataMax + 1']} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', fontSize: '12px' }}
          labelStyle={{ color: '#9ca3af' }}
          itemStyle={{ color: '#10b981' }}
          formatter={v => [`${v} kg`, 'Weight']}
        />
        <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default function Progress() {
  const [sessions] = useState(getSessions)
  const [selectedExercise, setSelectedExercise] = useState('')
  const [chartMode, setChartMode] = useState('weight')

  const bodyweightData = getBodyweight()
  const prs = getPersonalRecords(sessions)
  const totalVolume = getTotalVolume(sessions)
  const streak = getCurrentStreak(sessions)

  // Exercises that appear in 2+ sessions
  const exerciseCounts = {}
  for (const s of sessions) {
    for (const ex of s.exercises) {
      exerciseCounts[ex.name] = (exerciseCounts[ex.name] || 0) + 1
    }
  }
  const allExercises = Object.entries(exerciseCounts)
    .filter(([, count]) => count >= 2)
    .map(([name]) => name)
    .sort()

  const weeksTraining = sessions.length > 0
    ? Math.max(1, Math.ceil(
        (new Date() - new Date(
          [...sessions].sort((a, b) => a.date.localeCompare(b.date))[0].date
        )) / (7 * 86400000)
      ))
    : 0

  const prEntries = Object.entries(prs)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Progress</h1>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{sessions.length}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Total Sessions</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{Math.round(totalVolume).toLocaleString()}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Total Volume (kg)</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{streak}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Current Streak</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{weeksTraining}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Weeks Training</p>
        </div>
      </div>

      {/* Exercise chart */}
      {allExercises.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-3 flex-wrap">
            <label htmlFor="exercise-select" className="sr-only">Select exercise</label>
            <select
              id="exercise-select"
              value={selectedExercise}
              onChange={e => setSelectedExercise(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm min-h-[44px]"
            >
              <option value="">Select exercise...</option>
              {allExercises.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>

            <div className="flex gap-1">
              {['weight', 'volume'].map(m => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setChartMode(m)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors min-h-[44px] ${
                    chartMode === m
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {m === 'weight' ? 'Weight' : 'Volume'}
                </button>
              ))}
            </div>
          </div>

          {selectedExercise && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
              <ProgressChart exerciseName={selectedExercise} sessions={sessions} mode={chartMode} />
            </div>
          )}
        </div>
      )}

      {/* Personal Records */}
      {prEntries.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Personal Records</h2>
          <div className="grid grid-cols-2 gap-3">
            {prEntries.map(([name, pr]) => (
              <PRBadge key={name} exerciseName={name} weightKg={pr.weightKg} date={pr.date} />
            ))}
          </div>
        </div>
      )}

      {/* Body Weight chart */}
      {bodyweightData.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Body Weight</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <BodyweightChart data={bodyweightData} />
          </div>
        </div>
      )}

      {/* Empty state */}
      {sessions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            Log some workouts to see your progress here.
          </p>
        </div>
      )}
    </div>
  )
}
