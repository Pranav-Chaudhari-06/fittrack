import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { formatDate } from '../utils/dateUtils'

export default function ProgressChart({ exerciseName, sessions, mode }) {
  const data = sessions
    .filter(s => s.exercises.some(e => e.name === exerciseName))
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(s => {
      const ex = s.exercises.find(e => e.name === exerciseName)
      const value = mode === 'volume'
        ? ex.sets.reduce((t, set) => t + set.reps * set.weightKg, 0)
        : Math.max(...ex.sets.map(set => set.weightKg))
      return { date: s.date, label: formatDate(s.date), value }
    })

  if (data.length < 2) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400 py-8 text-center">
        Need at least 2 sessions to chart.
      </p>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
        <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="#9ca3af" />
        <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" width={40} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', fontSize: '12px' }}
          labelStyle={{ color: '#9ca3af' }}
          itemStyle={{ color: '#60a5fa' }}
          formatter={v => [`${v} ${mode === 'volume' ? 'kg·reps' : 'kg'}`, mode === 'volume' ? 'Volume' : 'Weight']}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={{ r: 4, fill: '#3b82f6' }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
