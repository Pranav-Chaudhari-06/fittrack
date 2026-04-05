export const WEEKLY_PLAN = [
  {
    day: 'Sunday',
    dayType: 'Rest',
    exercises: [],
    restNote: 'Optional 30–40 min walk or light jog.'
  },
  {
    day: 'Monday',
    dayType: 'Push',
    exercises: [
      { name: 'Flat DB Press',           sets: 4, reps: 12, notes: 'Feel the chest stretch at the bottom' },
      { name: 'Incline DB Press',        sets: 3, reps: 12, notes: 'Keep elbows at 45 degrees' },
      { name: 'Lateral Raise',           sets: 3, reps: 15, notes: 'Control the descent' },
      { name: 'Overhead DB Press',       sets: 3, reps: 12, notes: 'Press straight up, do not flare elbows' },
      { name: 'Cable Pushdown (Rope)',   sets: 3, reps: 15, notes: 'Fully extend at the bottom' },
    ]
  },
  {
    day: 'Tuesday',
    dayType: 'Pull',
    exercises: [
      { name: 'Lat Pulldown',           sets: 4, reps: 12, notes: 'Pull to upper chest, squeeze lats' },
      { name: 'Seated Cable Row',       sets: 3, reps: 12, notes: 'Keep back straight, squeeze shoulder blades' },
      { name: 'DB Row',                 sets: 3, reps: 12, notes: 'One arm at a time, full range of motion' },
      { name: 'DB Curl',                sets: 3, reps: 12, notes: 'No swinging, control the negative' },
      { name: 'Hammer Curl',            sets: 3, reps: 15, notes: 'Keep elbows pinned to sides' },
    ]
  },
  {
    day: 'Wednesday',
    dayType: 'Legs',
    exercises: [
      { name: 'Squat',                  sets: 4, reps: 12, notes: 'Go to parallel or below, keep chest up' },
      { name: 'Leg Extension',          sets: 3, reps: 15, notes: 'Squeeze at the top, slow descent' },
      { name: 'Leg Curl',               sets: 3, reps: 15, notes: 'Control the movement both ways' },
      { name: 'Lunges',                 sets: 3, reps: 12, notes: 'Per leg, keep torso upright' },
      { name: 'Calf Raise',             sets: 4, reps: 20, notes: 'Full stretch at the bottom, pause at top' },
    ]
  },
  {
    day: 'Thursday',
    dayType: 'Rest',
    exercises: [],
    restNote: 'Active recovery or full rest.'
  },
  {
    day: 'Friday',
    dayType: 'Push',
    exercises: [
      { name: 'Decline DB Press',              sets: 4, reps: 12, notes: 'Focus on lower chest squeeze' },
      { name: 'DB Fly',                        sets: 3, reps: 15, notes: 'Slight bend in elbows, wide arc' },
      { name: 'Front Raise',                   sets: 3, reps: 15, notes: 'Alternate arms or both together' },
      { name: 'Lateral Raise',                 sets: 3, reps: 15, notes: 'Control the descent' },
      { name: 'Tricep Overhead Extension',     sets: 3, reps: 12, notes: 'Keep elbows close to head' },
      { name: 'Cable Bar Pushdown',            sets: 3, reps: 15, notes: 'Lock elbows, squeeze triceps' },
    ]
  },
  {
    day: 'Saturday',
    dayType: 'Pull',
    exercises: [
      { name: 'Wide Grip Lat Pulldown',  sets: 4, reps: 12, notes: 'Wide grip, pull to upper chest' },
      { name: 'Machine Row',             sets: 3, reps: 12, notes: 'Squeeze shoulder blades together' },
      { name: 'Face Pulls',              sets: 3, reps: 20, notes: 'Pull to face level, external rotate' },
      { name: 'Incline DB Curl',         sets: 3, reps: 12, notes: 'Let arms hang fully, slow curl up' },
      { name: 'Concentration Curl',      sets: 3, reps: 12, notes: 'Elbow on inner thigh, full squeeze' },
    ]
  },
]
