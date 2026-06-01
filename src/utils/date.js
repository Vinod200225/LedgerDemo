export function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

export function monthKey(d = new Date()) {
  const dt = typeof d === 'string' ? new Date(d) : d
  return dt.toISOString().slice(0, 7)
}

export function daysBetween(a, b) {
  const dA = typeof a === 'string' ? new Date(a) : a
  const dB = typeof b === 'string' ? new Date(b) : b
  return Math.round((dB - dA) / 86400000)
}

export function fmtDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function fmtShortDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

export function addMonths(date, n) {
  const d = new Date(date)
  d.setMonth(d.getMonth() + n)
  return d
}
