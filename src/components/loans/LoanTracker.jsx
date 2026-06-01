import { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import Modal from '../shared/Modal.jsx'
import LoanCard from './LoanCard.jsx'
import LoanForm from './LoanForm.jsx'
import PayoffChart from './PayoffChart.jsx'
import { formatInr } from '../../utils/format.js'

export default function LoanTracker() {
  const { state, dispatch } = useApp()
  const [editing, setEditing] = useState(null)   // null | 'new' | loan object

  const total = state.loans.reduce((s, l) => s + Math.max(0, (l.principal || 0) - (l.paid || 0)), 0)
  const closed = state.loans.filter(l => l.status === 'closed')
  const open = state.loans.filter(l => l.status !== 'closed')

  function save(form) {
    if (editing === 'new') dispatch({ type: 'LOAN_ADD', loan: form })
    else dispatch({ type: 'LOAN_UPDATE', loan: { ...editing, ...form } })
    setEditing(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="label">All loans</div>
          <div className="text-xl font-bold text-slate-50">{formatInr(total)} outstanding</div>
        </div>
        <button className="btn-primary" onClick={() => setEditing('new')}>+ Add loan</button>
      </div>

      {open.length > 0 && <PayoffChart loans={open} />}

      <div className="space-y-3">
        {open.map(loan => (
          <LoanCard
            key={loan.id}
            loan={loan}
            onEdit={() => setEditing(loan)}
            onDelete={() => {
              if (confirm(`Delete "${loan.name}"?`)) dispatch({ type: 'LOAN_DELETE', id: loan.id })
            }}
          />
        ))}
        {open.length === 0 && (
          <div className="card text-center text-slate-400 text-sm">
            🎉 No active loans. Add one to start tracking.
          </div>
        )}
      </div>

      {closed.length > 0 && (
        <details className="card">
          <summary className="cursor-pointer text-sm text-slate-400">Closed loans ({closed.length})</summary>
          <div className="space-y-2 mt-3">
            {closed.map(l => (
              <div key={l.id} className="flex justify-between text-sm">
                <span className="text-slate-300">{l.name}</span>
                <span className="text-slate-500">{formatInr(l.principal)}</span>
              </div>
            ))}
          </div>
        </details>
      )}

      <Modal
        open={editing !== null}
        title={editing === 'new' ? 'Add loan' : 'Edit loan'}
        onClose={() => setEditing(null)}
      >
        <LoanForm
          initial={editing === 'new' ? null : editing}
          onSubmit={save}
          onCancel={() => setEditing(null)}
        />
      </Modal>
    </div>
  )
}
