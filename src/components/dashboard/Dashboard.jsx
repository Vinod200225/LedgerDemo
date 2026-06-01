import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext.jsx'
import NetWorthCard from './NetWorthCard.jsx'
import CashFlowSummary from './CashFlowSummary.jsx'
import DebtFreeCountdown from '../projection/DebtFreeCountdown.jsx'
import UpcomingReminders from '../calendar/UpcomingReminders.jsx'
import IOSInstallGuide from '../shared/IOSInstallGuide.jsx'
import { formatInr } from '../../utils/format.js'

export default function Dashboard({ basePath }) {
  const { state } = useApp()
  const salary = Number(state.config?.currentSalary || 0)

  return (
    <div className="space-y-4">
      <IOSInstallGuide />

      <NetWorthCard />

      {salary > 0 && (
        <div className="card">
          <div className="label">Current monthly salary</div>
          <div className="text-2xl font-bold text-slate-50 mt-1">{formatInr(salary)}</div>
          {state.config?.newSalary > 0 && (
            <div className="text-xs text-slate-400 mt-1">
              Jumps to {formatInr(state.config.newSalary)} on{' '}
              {state.config.newSalaryStartDate || '—'}
            </div>
          )}
        </div>
      )}

      <CashFlowSummary />

      <DebtFreeCountdown />

      <UpcomingReminders limit={3} basePath={basePath} />

      <div className="grid grid-cols-2 gap-3">
        <Link to={`${basePath}/loans`} className="card hover:bg-ink-800 transition-colors">
          <div className="text-2xl">💳</div>
          <div className="mt-1 font-semibold text-slate-100">Manage loans</div>
          <div className="text-xs text-slate-400">{state.loans.length} total</div>
        </Link>
        <Link to={`${basePath}/budget`} className="card hover:bg-ink-800 transition-colors">
          <div className="text-2xl">📊</div>
          <div className="mt-1 font-semibold text-slate-100">Budget</div>
          <div className="text-xs text-slate-400">Plan + split</div>
        </Link>
      </div>
    </div>
  )
}
