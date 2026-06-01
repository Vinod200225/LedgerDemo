import { formatInr, pct } from '../../utils/format.js'
import { fmtDate, daysBetween, todayIso } from '../../utils/date.js'

function healthFor(dueDate, status) {
  if (status !== 'active' || !dueDate) return { color: 'bg-ink-700 text-slate-300', label: status === 'informal' ? 'Informal' : 'No date' }
  const days = daysBetween(todayIso(), dueDate)
  if (days < 0)  return { color: 'bg-bad/20 text-bad',  label: `Overdue ${-days}d` }
  if (days <= 7) return { color: 'bg-warn/20 text-warn', label: `Due in ${days}d` }
  return { color: 'bg-good/20 text-good', label: `Due in ${days}d` }
}

export default function LoanCard({ loan, onEdit, onDelete }) {
  const remaining = Math.max(0, (loan.principal || 0) - (loan.paid || 0))
  const progress = pct(loan.paid || 0, loan.principal || 1)
  const health = healthFor(loan.dueDate, loan.status)

  return (
    <div className="card">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-slate-100 truncate">{loan.name}</h3>
            <span className={'chip ' + health.color}>{health.label}</span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">{loan.source || '—'}</div>
        </div>
        <div className="flex gap-1 shrink-0">
          <button onClick={onEdit} className="btn-ghost !px-2 !py-1 text-xs">Edit</button>
          <button onClick={onDelete} className="btn-ghost !px-2 !py-1 text-xs text-bad">×</button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
        <Cell label="Principal" value={formatInr(loan.principal)} />
        <Cell label="Paid" value={formatInr(loan.paid)} tone="text-good" />
        <Cell label="Remaining" value={formatInr(remaining)} tone="text-bad" />
      </div>

      <div className="mt-3">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>Repayment progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-ink-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-brand-400"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
        <span>EMI: <span className="text-slate-200 font-medium">{formatInr(loan.emi)}</span></span>
        <span>Due: <span className="text-slate-200 font-medium">{fmtDate(loan.dueDate)}</span></span>
      </div>
    </div>
  )
}

function Cell({ label, value, tone = 'text-slate-100' }) {
  return (
    <div className="rounded-lg bg-ink-800 px-2 py-1.5">
      <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className={'text-sm font-semibold ' + tone}>{value}</div>
    </div>
  )
}
