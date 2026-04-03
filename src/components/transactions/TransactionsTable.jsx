import { Edit3, Trash2 } from 'lucide-react'
import { formatDate, formatCurrency } from '../../utils/formatters'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

function TransactionCard({ transaction, selectedRole, onEdit, onDelete }) {
  return (
    <article className="rounded-[1.75rem] border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{transaction.description}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{formatDate(transaction.date)}</p>
        </div>
        <Badge tone={transaction.type === 'income' ? 'green' : 'red'}>{transaction.type}</Badge>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950/50">
          <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Category</p>
          <p className="mt-1 font-medium text-slate-700 dark:text-slate-200">{transaction.category}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950/50">
          <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Amount</p>
          <p
            className={`mt-1 font-semibold ${
              transaction.type === 'income'
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">{selectedRole} access</span>
        {selectedRole === 'admin' ? (
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => onEdit(transaction)}>
              <Edit3 className="h-3.5 w-3.5" />
              Edit
            </Button>
            <Button variant="danger" size="sm" onClick={() => onDelete(transaction.id)}>
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </Button>
          </div>
        ) : (
          <span className="text-xs text-slate-400">Viewer only</span>
        )}
      </div>
    </article>
  )
}

export default function TransactionsTable({ transactions, selectedRole, onEdit, onDelete }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:hidden">
        {transactions.map((transaction) => (
          <TransactionCard
            key={transaction.id}
            transaction={transaction}
            selectedRole={selectedRole}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 md:block">
        <div className="max-h-[540px] overflow-auto">
          <table className="min-w-full text-left">
            <thead className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur dark:bg-slate-950/95">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Date</th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Description</th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Category</th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Type</th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Amount</th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200/70 bg-slate-50 dark:divide-slate-800 dark:bg-slate-950/40">
                  {transactions.map((transaction) => (
                    <tr
                    key={transaction.id}
                    className="transition-colors hover:bg-slate-100/80 dark:hover:bg-slate-800/50"
                  >
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700 dark:text-slate-300">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {transaction.description}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700 dark:text-slate-300">
                    {transaction.category}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <Badge tone={transaction.type === 'income' ? 'green' : 'red'}>
                      {transaction.type}
                    </Badge>
                  </td>
                  <td
                    className={`whitespace-nowrap px-5 py-4 text-sm font-semibold ${
                      transaction.type === 'income'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    {selectedRole === 'admin' ? (
                      <div className="flex flex-wrap gap-2">
                        <Button variant="secondary" size="sm" onClick={() => onEdit(transaction)}>
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </Button>
                        <Button variant="danger" size="sm" onClick={() => onDelete(transaction.id)}>
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </Button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">Viewer only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
