const KEYS = {
  sessions:   'fittrack_sessions',
  bodyweight: 'fittrack_bodyweight',
  profile:    'fittrack_profile',
}

export function getSessions() {
  return JSON.parse(localStorage.getItem(KEYS.sessions) || '[]')
}
export function saveSession(session) {
  const sessions = getSessions()
  const idx = sessions.findIndex(s => s.id === session.id)
  if (idx >= 0) sessions[idx] = session
  else sessions.push(session)
  localStorage.setItem(KEYS.sessions, JSON.stringify(sessions))
}
export function deleteSession(id) {
  const sessions = getSessions().filter(s => s.id !== id)
  localStorage.setItem(KEYS.sessions, JSON.stringify(sessions))
}
export function getBodyweight() {
  return JSON.parse(localStorage.getItem(KEYS.bodyweight) || '[]')
}
export function saveBodyweight(entry) {
  const entries = getBodyweight()
  const idx = entries.findIndex(e => e.date === entry.date)
  if (idx >= 0) entries[idx] = entry
  else entries.push(entry)
  localStorage.setItem(KEYS.bodyweight, JSON.stringify(entries))
}
export function getProfile() {
  return JSON.parse(localStorage.getItem(KEYS.profile) || 'null')
}
export function saveProfile(profile) {
  localStorage.setItem(KEYS.profile, JSON.stringify(profile))
}
