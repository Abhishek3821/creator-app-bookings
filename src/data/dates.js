// The mock "today" matches the Figma frame, where Oct 1–11 are already in the past
export const MOCK_TODAY = '2026-10-12'
export const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
export const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
export const fmt = (s, opts) => parse(s).toLocaleDateString('en-US', opts)
export const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 86400000) + 1
export const rangeLabel = (start, end) => {
  const a = parse(start), b = parse(end)
  const mon = a.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
  return { mon, days: start === end ? `${a.getDate()}` : a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()}` : `${a.getDate()}–${b.toLocaleDateString('en-US', { month: 'short' })} ${b.getDate()}` }
}

