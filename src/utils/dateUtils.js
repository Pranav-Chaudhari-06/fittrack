export function todayStr() {
  return new Date().toISOString().split('T')[0]
}
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })
}
export function getDayIndex() {
  return new Date().getDay()  // 0 = Sunday
}
export function getDayName() {
  return new Date().toLocaleDateString('en-IN', { weekday: 'long' })
}
export function getHourGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}
