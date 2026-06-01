// ─────────────────────────────────────────────────────────────────────────────
// EVERYDAY ACCOUNT — "Personal"
// This is the normal account shown after the everyday login.
// 100% FAKE data for showcase only. No real people, amounts, or sheet links.
// ─────────────────────────────────────────────────────────────────────────────

export const personal = {
  label: 'Personal',

  loans: [
    { id: 1, name: 'Car Loan',      principal: 600000, paid: 240000, emi: 18000, dueDate: '2026-06-07', source: 'Bank',          status: 'active'   },
    { id: 2, name: 'Credit Card',   principal: 85000,  paid: 35000,  emi: 7500,  dueDate: '2026-06-12', source: 'Credit Card',   status: 'active'   },
    { id: 3, name: 'Phone EMI',     principal: 96000,  paid: 64000,  emi: 8000,  dueDate: '2026-06-20', source: 'Loan App',      status: 'active'   },
    { id: 4, name: 'Friend (Ravi)', principal: 50000,  paid: 20000,  emi: 0,     dueDate: null,         source: 'Friend/Family', status: 'informal' }
  ],

  transactions: [
    { id: 101, date: '2026-06-01', category: 'Salary',        amount: 85000, note: 'Monthly salary',        type: 'income'  },
    { id: 102, date: '2026-06-02', category: 'Rent',          amount: 22000, note: 'Apartment rent',         type: 'expense' },
    { id: 103, date: '2026-06-03', category: 'Groceries',     amount: 6800,  note: 'Big Bazaar',             type: 'expense' },
    { id: 104, date: '2026-06-05', category: 'EMI',           amount: 18000, note: 'Car loan EMI',           type: 'expense' },
    { id: 105, date: '2026-06-08', category: 'Utilities',     amount: 3200,  note: 'Electricity + water',    type: 'expense' },
    { id: 106, date: '2026-06-10', category: 'Food/Dining',   amount: 2400,  note: 'Weekend dinner',         type: 'expense' },
    { id: 107, date: '2026-06-12', category: 'Transport',     amount: 1800,  note: 'Fuel',                   type: 'expense' },
    { id: 108, date: '2026-06-14', category: 'Subscriptions', amount: 1100,  note: 'Streaming + music',      type: 'expense' },
    { id: 109, date: '2026-06-15', category: 'Lifestyle',     amount: 4500,  note: 'New shoes',              type: 'expense' },
    { id: 110, date: '2026-06-18', category: 'Health',        amount: 2600,  note: 'Pharmacy',               type: 'expense' },
    { id: 111, date: '2026-05-01', category: 'Salary',        amount: 85000, note: 'Monthly salary',         type: 'income'  },
    { id: 112, date: '2026-05-04', category: 'Rent',          amount: 22000, note: 'Apartment rent',         type: 'expense' },
    { id: 113, date: '2026-05-16', category: 'Family',        amount: 8000,  note: 'Family support',         type: 'expense' }
  ],

  reminders: [
    { id: 201, title: 'LIC Premium',      date: '2026-08-15', recurrence: 'yearly', amount: 25000, type: 'LIC',       notes: 'Policy #LIC-DEMO-001' },
    { id: 202, title: 'Health Insurance', date: '2026-09-01', recurrence: 'yearly', amount: 18000, type: 'Insurance', notes: 'Family floater'        },
    { id: 203, title: 'Mom Birthday',     date: '2026-07-22', recurrence: 'yearly', amount: 5000,  type: 'Birthday',  notes: 'Plan a gift'           },
    { id: 204, title: 'Car Insurance',    date: '2026-10-05', recurrence: 'yearly', amount: 14000, type: 'Insurance', notes: ''                      }
  ],

  budget: {
    '2026-06': {
      Rent:          { budgeted: 22000, actual: 22000 },
      Groceries:     { budgeted: 8000,  actual: 6800  },
      Utilities:     { budgeted: 3500,  actual: 3200  },
      Transport:     { budgeted: 2500,  actual: 1800  },
      EMI:           { budgeted: 18000, actual: 18000 },
      'Food/Dining': { budgeted: 3000,  actual: 2400  },
      Lifestyle:     { budgeted: 4000,  actual: 4500  },
      Health:        { budgeted: 2000,  actual: 2600  },
      Subscriptions: { budgeted: 1200,  actual: 1100  }
    }
  },

  config: {
    currentSalary: 85000,
    newSalary: 150000,
    newSalaryStartDate: '2026-07-01',
    debtFreeGoal: '2027-03-01',
    splitPostDebt: { invest: 40, savings: 20, lifestyle: 20, family: 20 }
  }
}
