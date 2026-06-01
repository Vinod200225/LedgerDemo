import { useState, useEffect } from 'react'
import { LOAN_STATUS, LOAN_SOURCES } from '../../config/constants.js'

const EMPTY = {
  name: '',
  principal: 0,
  paid: 0,
  emi: 0,
  dueDate: '',
  source: LOAN_SOURCES[0],
  status: LOAN_STATUS.ACTIVE
}

export default function LoanForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    setForm({ ...EMPTY, ...(initial || {}) })
  }, [initial])

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function submit(e) {
    e.preventDefault()
    onSubmit({
      ...form,
      principal: Number(form.principal) || 0,
      paid: Number(form.paid) || 0,
      emi: Number(form.emi) || 0,
      dueDate: form.dueDate || null
    })
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Field label="Name">
        <input className="input" required value={form.name} onChange={e => set('name', e.target.value)} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Principal (₹)">
          <input type="number" min="0" className="input" value={form.principal} onChange={e => set('principal', e.target.value)} />
        </Field>
        <Field label="Paid so far (₹)">
          <input type="number" min="0" className="input" value={form.paid} onChange={e => set('paid', e.target.value)} />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="EMI (₹/mo)">
          <input type="number" min="0" className="input" value={form.emi} onChange={e => set('emi', e.target.value)} />
        </Field>
        <Field label="Due date">
          <input type="date" className="input" value={form.dueDate || ''} onChange={e => set('dueDate', e.target.value)} />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Source">
          <select className="input" value={form.source} onChange={e => set('source', e.target.value)}>
            {LOAN_SOURCES.map(s => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Status">
          <select className="input" value={form.status} onChange={e => set('status', e.target.value)}>
            <option value={LOAN_STATUS.ACTIVE}>Active</option>
            <option value={LOAN_STATUS.INFORMAL}>Informal</option>
            <option value={LOAN_STATUS.CLOSED}>Closed</option>
          </select>
        </Field>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn-primary">Save</button>
      </div>
    </form>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  )
}
