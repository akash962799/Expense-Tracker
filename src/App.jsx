import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'expense-tracker-expenses'

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem(STORAGE_KEY)
    if (savedExpenses) {
      try {
        return JSON.parse(savedExpenses)
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }

    return [
      {
        id: crypto.randomUUID(),
        title: 'Groceries',
        amount: 1200,
        category: 'Food',
        date: '2026-05-03',
      },
      {
        id: crypto.randomUUID(),
        title: 'Cab ride',
        amount: 350,
        category: 'Transport',
        date: '2026-05-02',
      },
    ]
  })
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
  })

  const totalSpent = useMemo(
    () => expenses.reduce((sum, expense) => sum + expense.amount, 0),
    [expenses],
  )

  const averageSpent = useMemo(() => {
    if (!expenses.length) return 0
    return Math.round(totalSpent / expenses.length)
  }, [expenses, totalSpent])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddExpense = (event) => {
    event.preventDefault()

    if (!formData.title.trim() || !formData.amount || !formData.date) {
      return
    }

    const newExpense = {
      id: crypto.randomUUID(),
      title: formData.title.trim(),
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
    }

    setExpenses((prev) =>
      [...prev, newExpense].sort((a, b) => new Date(b.date) - new Date(a.date)),
    )
    setFormData((prev) => ({ ...prev, title: '', amount: '' }))
  }

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  }, [expenses])

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value)

  const categoryStyles = {
    Food: 'bg-emerald-100 text-emerald-700',
    Transport: 'bg-sky-100 text-sky-700',
    Bills: 'bg-violet-100 text-violet-700',
    Shopping: 'bg-amber-100 text-amber-700',
    Other: 'bg-slate-100 text-slate-700',
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4 py-8 text-slate-100">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur md:p-8">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-violet-400/20 blur-3xl" />
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Personal Finance</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Expense Tracker</h1>
          <p className="mt-2 text-sm text-slate-300">
            Track daily spending with a clean, modern layout.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-lg backdrop-blur">
            <p className="text-sm text-slate-300">Total Expenses</p>
            <p className="mt-2 text-2xl font-semibold text-white">{formatCurrency(totalSpent)}</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-lg backdrop-blur">
            <p className="text-sm text-slate-300">Entries</p>
            <p className="mt-2 text-2xl font-semibold text-white">{expenses.length}</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-lg backdrop-blur">
            <p className="text-sm text-slate-300">Average Spend</p>
            <p className="mt-2 text-2xl font-semibold text-white">{formatCurrency(averageSpent)}</p>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr,1.4fr]">
          <form
            className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur md:p-6"
            onSubmit={handleAddExpense}
          >
            <h2 className="text-lg font-semibold text-white">Add Expense</h2>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="mb-1 block text-sm text-slate-300">Title</span>
                <input
                  className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2.5 text-slate-100 outline-none transition focus:border-cyan-300"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Lunch"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-300">Amount (INR)</span>
                <input
                  className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2.5 text-slate-100 outline-none transition focus:border-cyan-300"
                  type="number"
                  min="1"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-300">Category</span>
                <select
                  className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2.5 text-slate-100 outline-none transition focus:border-cyan-300"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option>Food</option>
                  <option>Transport</option>
                  <option>Bills</option>
                  <option>Shopping</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-300">Date</span>
                <input
                  className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2.5 text-slate-100 outline-none transition focus:border-cyan-300"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-3 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            >
              Add Expense
            </button>
          </form>

          <section className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur md:p-6">
            <h2 className="text-lg font-semibold text-white">Recent Expenses</h2>
            {expenses.length ? (
              <ul className="mt-4 space-y-3">
                {expenses.map((expense) => (
                  <li
                    key={expense.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-3.5"
                  >
                    <div>
                      <p className="font-medium text-slate-100">{expense.title}</p>
                      <p className="text-sm text-slate-400">
                        {new Date(expense.date).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                    <div className="ml-auto flex items-center gap-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs ${
                          categoryStyles[expense.category] || categoryStyles.Other
                        }`}
                      >
                        {expense.category}
                      </span>
                      <p className="w-24 text-right font-semibold text-slate-100">
                        {formatCurrency(expense.amount)}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleDeleteExpense(expense.id)}
                        className="rounded-lg border border-white/20 px-2.5 py-1 text-xs text-slate-300 transition hover:bg-white/10"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-slate-400">
                No expenses added yet. Use the form to create your first entry.
              </p>
            )}
          </section>
        </section>
      </div>
    </main>
  )
}

export default App
