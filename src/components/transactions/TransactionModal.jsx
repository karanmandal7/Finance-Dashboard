import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Badge from '../ui/Badge'

const emptyForm = {
  date: '',
  amount: '',
  category: 'Food',
  type: 'expense',
  description: '',
}

const categoryOptions = [
  'Salary',
  'Freelance',
  'Rent',
  'Food',
  'Transport',
  'Shopping',
  'Health',
  'Bills',
  'Entertainment',
  'Savings',
]

export default function TransactionModal({ open, mode, transaction, onClose, onSubmit }) {
  const initialValue = useMemo(() => {
    if (transaction) {
      return {
        date: transaction.date,
        amount: transaction.amount,
        category: transaction.category,
        type: transaction.type,
        description: transaction.description,
      }
    }
    return emptyForm
  }, [transaction])

  const [formData, setFormData] = useState(initialValue)
  const [error, setError] = useState('')

  useEffect(() => {
    setFormData(initialValue)
    setError('')
  }, [initialValue, open])

  useEffect(() => {
    const onEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    if (open) window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [open, onClose])

  if (!open) return null

  const handleChange = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.date || !formData.amount || !formData.category || !formData.description) {
      setError('Please fill in all fields before saving.')
      return
    }

    onSubmit({
      ...(transaction?.id ? { id: transaction.id } : {}),
      ...formData,
      amount: Number(formData.amount),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
      <div className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/60 bg-white shadow-[0_30px_100px_-45px_rgba(15,23,42,0.9)] dark:border-slate-800/80 dark:bg-slate-900">
        <div className="border-b border-slate-200/70 bg-slate-50/80 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/30 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge tone={mode === 'add' ? 'green' : 'violet'}>
                {mode === 'add' ? 'Add Transaction' : 'Edit Transaction'}
              </Badge>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                {mode === 'add' ? 'Create a new financial entry' : 'Update the selected transaction'}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Admin-only action for managing data directly in the frontend.
              </p>
            </div>

            <button
              onClick={onClose}
              className="rounded-2xl border border-slate-200/80 bg-white p-2.5 text-slate-500 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 px-5 py-5 sm:px-6 md:grid-cols-2">
          <Input
            label="Date"
            type="date"
            value={formData.date}
            onChange={(e) => handleChange('date', e.target.value)}
          />
          <Input
            label="Amount"
            type="number"
            min="1"
            value={formData.amount}
            onChange={(e) => handleChange('amount', e.target.value)}
            placeholder="Enter amount"
          />

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Category</span>
            <select
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm shadow-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-blue-400 dark:focus:ring-blue-400/10"
            >
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Type</span>
            <select
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value)}
              className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm shadow-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-blue-400 dark:focus:ring-blue-400/10"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>

          <div className="md:col-span-2">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Description</span>
              <textarea
                rows="4"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Short note about the transaction"
                className="w-full resize-none rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all duration-200 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-blue-400 dark:focus:ring-blue-400/10"
              />
            </label>
          </div>

          {error ? <p className="md:col-span-2 text-sm font-semibold text-rose-500">{error}</p> : null}

          <div className="md:col-span-2 flex flex-wrap justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{mode === 'add' ? 'Save Transaction' : 'Update Transaction'}</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
