import { createContext, useContext, useReducer, useMemo, useEffect } from 'react'
import { personal } from '../config/demoPersonal.js'
import { privateLedger } from '../config/demoPrivate.js'

const AppContext = createContext(null)

// 'public' route → everyday "Personal" account (normal login).
// 'real' route   → hidden "Private" account (secret password only).
// All values are fake demo data — see src/config/demoPersonal.js / demoPrivate.js
function seed(view) {
  const a = view === 'real' ? privateLedger : personal
  return {
    loans: a.loans,
    transactions: a.transactions,
    reminders: a.reminders,
    budget: a.budget,
    config: a.config
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload }

    case 'LOAN_ADD':
      return { ...state, loans: [...state.loans, { ...action.loan, id: Date.now() }] }
    case 'LOAN_UPDATE':
      return { ...state, loans: state.loans.map(l => l.id === action.loan.id ? { ...l, ...action.loan } : l) }
    case 'LOAN_DELETE':
      return { ...state, loans: state.loans.filter(l => l.id !== action.id) }

    case 'TX_ADD':
      return { ...state, transactions: [...state.transactions, { ...action.tx, id: Date.now() }] }
    case 'TX_DELETE':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.id) }

    case 'REMINDER_ADD':
      return { ...state, reminders: [...state.reminders, { ...action.r, id: Date.now() }] }
    case 'REMINDER_UPDATE':
      return { ...state, reminders: state.reminders.map(r => r.id === action.r.id ? { ...r, ...action.r } : r) }
    case 'REMINDER_DELETE':
      return { ...state, reminders: state.reminders.filter(r => r.id !== action.id) }

    case 'BUDGET_SET':
      return {
        ...state,
        budget: {
          ...state.budget,
          [action.month]: { ...(state.budget[action.month] || {}), [action.category]: action.value }
        }
      }

    case 'CONFIG_SET':
      return { ...state, config: { ...state.config, ...action.patch } }

    case 'CONFIG_SET_SPLIT':
      return { ...state, config: { ...state.config, splitPostDebt: action.split } }

    default:
      return state
  }
}

function storageKey(view) {
  return `ledger:demo:${view}:v1`
}

function loadLocal(view) {
  try {
    const raw = localStorage.getItem(storageKey(view))
    if (!raw) return null
    return JSON.parse(raw)
  } catch { return null }
}

export function AppProvider({ view, children }) {
  const initial = useMemo(() => loadLocal(view) || seed(view), [view])
  const [state, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    try { localStorage.setItem(storageKey(view), JSON.stringify(state)) } catch {}
  }, [state, view])

  const value = useMemo(() => ({ view, state, dispatch }), [view, state])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
