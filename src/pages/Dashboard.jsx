import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { WEEKLY_PLAN } from '../data/workoutPlan'
import { getSessions, getBodyweight, saveBodyweight } from '../utils/storage'
import { getDayIndex, getDayName, getHourGreeting, todayStr, formatDate } from '../utils/dateUtils'
import { getCurrentStreak } from '../utils/progressCalc'
import DayPlanCard from '../components/DayPlanCard'
import WorkoutCard from '../components/WorkoutCard'
import Toast from '../components/Toast'

export default function Dashboard() {
  const dayIndex = getDayIndex()
  const todayPlan = WEEKLY_PLAN[dayIndex]
  const sessions = getSessions()
  const streak = getCurrentStreak(sessions)
  const today = todayStr()
  const todaySession = sessions.find(s => s.date === today)

  const recentSessions = [...sessions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)

  const [bwEntries, setBwEntries] = useState(getBodyweight)
  const lastBw = bwEntries.length > 0
    ? [...bwEntries].sort((a, b) => b.date.localeCompare(a.date))[0]
    : null
  const [bwInput, setBwInput] = useState(lastBw ? String(lastBw.weightKg) : '')
  const [toast, setToast] = useState(null)

  const sparklineData = [...bwEntries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-10)
    .map(e => ({ value: e.weightKg }))

  function handleLogWeight() {
    const weight = parseFloat(bwInput)
    if (!weight || weight <= 0) return
    saveBodyweight({ date: today, weightKg: weight })
    setBwEntries(getBodyweight())
    setToast('Weight logged!')
  }

  return (
    <div className="space-y-6">
      {/* Greeting + date */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {getHourGreeting()} 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {formatDate(today)} — {getDayName()}
        </p>
      </div>

      {/* Streak pill */}
      {streak > 0 && (
        <div className="inline-flex items-center gap-1 px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-300 rounded-full text-sm font-medium">
          🔥 {streak} day streak
        </div>
      )}

      {/* Today's plan */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Today's Plan
        </h2>
        <DayPlanCard
          dayType={todayPlan.dayType}
          exercises={todayPlan.exercises}
          restNote={todayPlan.restNote}
        />
      </div>

      {/* Log / View button */}
      <Link
        to={todaySession ? '/history' : '/log'}
        className="block w-full text-center py-3 px-4 rounded-xl font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors min-h-[44px]"
      >
        {todaySession ? "View Today's Log" : "Log Today's Workout"}
      </Link>

      {/* Recent sessions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Recent Sessions
        </h2>
        {recentSessions.length > 0 ? (
          <div className="space-y-2">
            {recentSessions.map(session => (
              <WorkoutCard key={session.id} session={session} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No sessions logged yet. Start your first workout!
          </p>
        )}
      </div>

      {/* Body weight widget */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Body Weight
        </h2>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 space-y-3">
          {lastBw && (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{lastBw.weightKg} kg</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(lastBw.date)}</p>
              </div>
              {sparklineData.length >= 2 && (
                <div className="w-24 h-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sparklineData}>
                      <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <label className="sr-only" htmlFor="bw-input">Today's weight (kg)</label>
            <input
              id="bw-input"
              type="number"
              inputMode="decimal"
              step="0.1"
              placeholder="Today's weight (kg)"
              value={bwInput}
              onChange={e => setBwInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm min-h-[44px]"
            />
            <button
              type="button"
              onClick={handleLogWeight}
              className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium transition-colors min-h-[44px]"
            >
              Log Weight
            </button>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
