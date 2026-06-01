import { useState, useEffect } from 'react'
import { REMINDER_RECURRENCE, REMINDER_TYPES } from '../../config/constants.js'

const EMPTY = {
  title: '',
  date: '',
  recurrence: 'once',
  amount: 0,
  type: REMINDER_TYPES[0],
  notes: ''
}

export default function ReminderForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    setForm({ ...EMPTY, ...(initial || {}) })
  }, [initial])

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function submit(e) {
    e.preventDefault()
    onSubmit({ ...form, amount: Number(form.amount) || 0 })
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Field label="Title">
        <input className="input" required value={form.title} onChange={e => set('title', e.target.value)} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Date">
          <input type="date" required className="input" value={form.date} onChange={e => set('date', e.target.value)} />
        </Field>
        <Field label="Recurrence">
          <select className="input" value={form.recurrence} onChange={e => set('recurrence', e.target.value)}>
            {REMINDER_RECURRENCE.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Type">
          <select className="input" value={form.type} onChange={e => set('type', e.target.value)}>
            {REMINDER_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Amount (₹)">
          <input type="number" min="0" className="input" value={form.amount} onChange={e => set('amount', e.target.value)} />
        </Field>
      </div>
      <Field label="Notes">
        <textarea rows="2" className="input" value={form.notes} onChange={e => set('notes', e.target.value)} />
      </Field>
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
