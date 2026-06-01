export const LOAN_STATUS = {
  ACTIVE: 'active',
  INFORMAL: 'informal',
  CLOSED: 'closed'
}

export const LOAN_SOURCES = [
  'Loan App',
  'Bank',
  'Personal',
  'Friend/Family',
  'Credit Card',
  'Other'
]

export const EXPENSE_CATEGORIES = [
  'Rent',
  'Groceries',
  'Utilities',
  'Transport',
  'EMI',
  'Insurance',
  'Family',
  'Lifestyle',
  'Food/Dining',
  'Health',
  'Subscriptions',
  'Other'
]

export const REMINDER_RECURRENCE = [
  { value: 'once', label: 'One-time' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'half-yearly', label: 'Half-yearly' },
  { value: 'yearly', label: 'Yearly' }
]

export const REMINDER_TYPES = [
  'EMI',
  'Insurance',
  'LIC',
  'Birthday',
  'Anniversary',
  'Function/Event',
  'Bill',
  'Other'
]

export const SHEET_TABS = {
  TRANSACTIONS: 'Transactions',
  LOANS: 'Loans',
  BUDGET: 'Budget',
  REMINDERS: 'Reminders',
  CONFIG: 'Config'
}

export const SYNC_DEBOUNCE_MS = 1000
