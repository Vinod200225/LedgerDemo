// ─────────────────────────────────────────────────────────────────────────────
// HIDDEN ACCOUNT — "Private"
// This account is NOT advertised anywhere in the UI. It is only revealed when
// the secret password is entered on the otherwise-normal login screen.
// 100% FAKE data for showcase only. No real people, amounts, or sheet links.
// ─────────────────────────────────────────────────────────────────────────────

export const privateLedger = {
  label: 'Private',

  loans: [
    { id: 1, name: 'Home Loan',      principal: 3200000, paid: 900000, emi: 32000, dueDate: '2026-06-05', source: 'Bank',          status: 'active'   },
    { id: 2, name: 'Plot Loan',      principal: 1200000, paid: 300000, emi: 22000, dueDate: '2026-06-11', source: 'Bank',          status: 'active'   },
    { id: 3, name: 'Gold Loan',      principal: 450000,  paid: 150000, emi: 15000, dueDate: '2026-06-18', source: 'Loan App',      status: 'active'   },
    { id: 4, name: 'Family (Uncle)', principal: 200000,  paid: 50000,  emi: 0,     dueDate: null,         source: 'Friend/Family', status: 'informal' }
  ],

  transactions: [
    { id: 301, date: '2026-06-01', category: 'Salary',        amount: 240000, note: 'Consulting income',     type: 'income'  },
    { id: 302, date: '2026-06-02', category: 'EMI',           amount: 32000,  note: 'Home loan EMI',          type: 'expense' },
    { id: 303, date: '2026-06-03', category: 'EMI',           amount: 22000,  note: 'Plot loan EMI',          type: 'expense' },
    { id: 304, date: '2026-06-06', category: 'Family',        amount: 40000,  note: 'Household + support',    type: 'expense' },
    { id: 305, date: '2026-06-09', category: 'Lifestyle',     amount: 28000,  note: 'Watch',                  type: 'expense' },
    { id: 306, date: '2026-06-12', category: 'Income',        amount: 60000,  note: 'Rental income',          type: 'income'  },
    { id: 307, date: '2026-06-14', category: 'Health',        amount: 9500,   note: 'Health check-up',        type: 'expense' },
    { id: 308, date: '2026-06-17', category: 'Other',         amount: 35000,  note: 'Mutual fund SIP',        type: 'expense' },
    { id: 309, date: '2026-06-21', category: 'Food/Dining',   amount: 6200,   note: 'Dinner out',             type: 'expense' },
    { id: 310, date: '2026-05-01', category: 'Salary',        amount: 240000, note: 'Consulting income',      type: 'income'  },
    { id: 311, date: '2026-05-03', category: 'EMI',           amount: 32000,  note: 'Home loan EMI',          type: 'expense' },
    { id: 312, date: '2026-05-17', category: 'Other',         amount: 35000,  note: 'Mutual fund SIP',        type: 'expense' }
  ],

  reminders: [
    { id: 401, title: 'LIC Premium',       date: '2026-07-10', recurrence: 'yearly',  amount: 60000,  type: 'LIC',           notes: 'Policy #LIC-DEMO-009' },
    { id: 402, title: 'Term Insurance',    date: '2026-08-25', recurrence: 'yearly',  amount: 24000,  type: 'Insurance',     notes: ''                      },
    { id: 403, title: 'Property Tax',      date: '2026-09-30', recurrence: 'yearly',  amount: 18000,  type: 'Bill',          notes: ''                      },
    { id: 404, title: 'Anniversary',       date: '2026-11-14', recurrence: 'yearly',  amount: 15000,  type: 'Anniversary',   notes: 'Plan a trip'           }
  ],

  budget: {
    '2026-06': {
      EMI:           { budgeted: 54000,  actual: 54000  },
      Family:        { budgeted: 45000,  actual: 40000  },
      Lifestyle:     { budgeted: 20000,  actual: 28000  },
      Health:        { budgeted: 10000,  actual: 9500   },
      'Food/Dining': { budgeted: 8000,   actual: 6200   },
      Other:         { budgeted: 35000,  actual: 35000  }
    }
  },

  config: {
    currentSalary: 240000,
    newSalary: 300000,
    newSalaryStartDate: '2026-07-01',
    debtFreeGoal: '2028-01-01',
    splitPostDebt: { invest: 50, savings: 20, lifestyle: 10, family: 20 }
  }
}
