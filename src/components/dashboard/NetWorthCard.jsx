import { useApp } from '../../context/AppContext.jsx'
import { formatInr } from '../../utils/format.js'

export default function NetWorthCard() {
  const { state } = useApp()
  const totalDebt = state.loans.reduce((s, l) => s + Math.max(0, (l.principal || 0) - (l.paid || 0)), 0)
  const monthlyEmi = state.loans.reduce((s, l) => s + (l.emi || 0), 0)
  const activeCount = state.loans.filter(l => l.status === 'active').length

  return (
    <div className="card">
      <div className="label">Total outstanding debt</div>
      <div className="mt-1 text-3xl font-bold text-slate-50">{formatInr(totalDebt)}</div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-ink-800 px-3 py-2">
          <div className="label">Monthly EMI</div>
          <div className="text-base font-semibold text-slate-100">{formatInr(monthlyEmi)}</div>
        </div>
        <div className="rounded-xl bg-ink-800 px-3 py-2">
          <div className="label">Active loans</div>
          <div className="text-base font-semibold text-slate-100">{activeCount}</div>
        </div>
      </div>
    </div>
  )
}
