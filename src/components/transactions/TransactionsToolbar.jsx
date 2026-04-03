import { Filter, Plus, RotateCcw } from 'lucide-react'
import Button from '../ui/Button'
import Input from '../ui/Input'

export default function TransactionsToolbar({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeChange,
  categoryFilter,
  onCategoryChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  categories,
  onReset,
  onAdd,
  canAdd,
}) {
  return (
    <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-4 shadow-[0_18px_60px_-32px_rgba(15,23,42,0.35)] dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            <Filter className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Filter transactions</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Search, sort, and narrow down records.</p>
          </div>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <Button variant="secondary" onClick={onReset}>
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
          {canAdd ? (
            <Button onClick={onAdd}>
              <Plus className="h-4 w-4" />
              Add Transaction
            </Button>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <Input
            label="Search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search description, category, or type"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:col-span-5">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Type</span>
            <select
              value={typeFilter}
              onChange={(e) => onTypeChange(e.target.value)}
              className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm shadow-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-blue-400 dark:focus:ring-blue-400/10"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Category</span>
            <select
              value={categoryFilter}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm shadow-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-blue-400 dark:focus:ring-blue-400/10"
            >
              {categories.map((category) => (
                <option key={category} value={category.toLowerCase() === 'all' ? 'all' : category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:col-span-3">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm shadow-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-blue-400 dark:focus:ring-blue-400/10"
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="category">Category</option>
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Order</span>
            <select
              value={sortOrder}
              onChange={(e) => onSortOrderChange(e.target.value)}
              className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm shadow-sm transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950 dark:focus:border-blue-400 dark:focus:ring-blue-400/10"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between gap-3 sm:hidden xl:col-span-12">
          <Button variant="secondary" onClick={onReset} className="flex-1">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
          {canAdd ? (
            <Button onClick={onAdd} className="flex-1">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
