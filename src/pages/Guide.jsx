import { WEEKLY_PLAN } from '../data/workoutPlan'
import { WEIGHT_GUIDE } from '../data/weightGuide'

const BADGE_COLORS = {
  Push: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  Pull: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  Legs: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300',
  Rest: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
}

const FORM_TIPS = [
  {
    exercise: 'Squat',
    tips: 'Feet shoulder-width apart, toes slightly out. Brace your core, sit back and down to at least parallel. Keep your chest up and knees tracking over toes. Drive up through your heels.',
  },
  {
    exercise: 'DB Press (Flat / Incline / Decline)',
    tips: 'Retract your shoulder blades and keep them pinned to the bench. Lower the dumbbells until you feel a stretch in your chest, then press up without locking elbows. Keep elbows at roughly 45 degrees.',
  },
  {
    exercise: 'Lat Pulldown',
    tips: 'Grip slightly wider than shoulder width. Pull the bar to your upper chest, leading with your elbows. Squeeze your lats at the bottom, then control the return. Avoid leaning too far back.',
  },
  {
    exercise: 'DB Row',
    tips: 'One knee and hand on the bench, back flat. Pull the dumbbell toward your hip, squeezing your shoulder blade. Lower slowly under control. Keep your core tight to avoid rotating.',
  },
]

export default function Guide() {
  const weightGuideEntries = Object.entries(WEIGHT_GUIDE)

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Guide</h1>

      {/* Section 1: Weekly Split */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Weekly Split</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800">
                <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Day</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Type</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Exercises</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {WEEKLY_PLAN.map((day, i) => (
                <tr key={i} className="bg-white dark:bg-gray-800/50">
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white whitespace-nowrap">{day.day}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${BADGE_COLORS[day.dayType] || BADGE_COLORS.Rest}`}>
                      {day.dayType}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                    {day.exercises.length > 0
                      ? day.exercises.map(ex => `${ex.name} ${ex.sets}×${ex.reps}`).join(', ')
                      : <span className="italic text-gray-400 dark:text-gray-500">{day.restNote}</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Weight Guide */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Weight Guide</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800">
                <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Exercise</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Start Range (kg)</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">4–6 Week Target (kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {weightGuideEntries.map(([name, guide]) => (
                <tr key={name} className="bg-white dark:bg-gray-800/50">
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white whitespace-nowrap">{name}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{guide.startMin}–{guide.startMax}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{guide.targetMin}–{guide.targetMax}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Progressive Overload Rules */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Progressive Overload Rules</h2>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-blue-500 font-bold text-lg leading-none mt-0.5">1</span>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Complete all prescribed sets and reps at your current weight before increasing.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-blue-500 font-bold text-lg leading-none mt-0.5">2</span>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Increase by <strong>+2 kg</strong> for compound lifts (presses, rows, squats, pulldowns) and <strong>+1 kg</strong> for isolation exercises (curls, raises, extensions).
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-blue-500 font-bold text-lg leading-none mt-0.5">3</span>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              If you fail to complete all reps at the new weight for 2 sessions in a row, drop back to the previous weight and build up again.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Form Tips */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Form Tips</h2>
        <div className="space-y-3">
          {FORM_TIPS.map((tip, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{tip.exercise}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{tip.tips}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: About */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">About This Plan</h2>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            This Push/Pull/Legs plan is tailored for an 80 kg, 165 cm male beginner who started training in April 2025.
            It uses a 6-day split with two rest days (Thursday and Sunday), focusing on dumbbell and cable exercises
            available in a typical commercial gym. Weights and rep ranges are calibrated for someone starting from scratch,
            with progressive overload built into the tracking logic. Adjust as you grow stronger.
          </p>
        </div>
      </section>
    </div>
  )
}
