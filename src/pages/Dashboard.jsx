import { useMemo } from 'react'
import { Wallet, BanknoteArrowUp, BanknoteArrowDown } from 'lucide-react'
import { useDashboardStore } from '../store/dashboardStore'
import {
  buildCategoryBreakdown,
  buildMonthlyTrend,
  calculateSummary,
  filterTransactions,
  getCategoryOptions,
  getInsights,
} from '../utils/calculations'
import { exportTransactionsAsCsv, exportTransactionsAsJson } from '../utils/exportData'
import { formatCurrency } from '../utils/formatters'
import Header from '../components/layout/Header'
import StatCard from '../components/ui/StatCard'
import SectionCard from '../components/ui/SectionCard'
import BalanceTrendChart from '../components/charts/BalanceTrendChart'
import SpendingBreakdownChart from '../components/charts/SpendingBreakdownChart'
import TransactionsToolbar from '../components/transactions/TransactionsToolbar'
import TransactionsTable from '../components/transactions/TransactionsTable'
import EmptyState from '../components/transactions/EmptyState'
import InsightsPanel from '../components/insights/InsightsPanel'
import TransactionModal from '../components/transactions/TransactionModal'

export default function Dashboard() {
  const {
    transactions,
    selectedRole,
    darkMode,
    searchQuery,
    typeFilter,
    categoryFilter,
    sortBy,
    sortOrder,
    setSelectedRole,
    toggleDarkMode,
    setSearchQuery,
    setTypeFilter,
    setCategoryFilter,
    setSortBy,
    setSortOrder,
    resetFilters,
    openAddModal,
    openEditModal,
    closeModal,
    isModalOpen,
    editingTransaction,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useDashboardStore()

  const categories = useMemo(() => getCategoryOptions(transactions), [transactions])
  const summary = useMemo(() => calculateSummary(transactions), [transactions])
  const monthlyTrend = useMemo(() => buildMonthlyTrend(transactions), [transactions])
  const categoryBreakdown = useMemo(() => buildCategoryBreakdown(transactions), [transactions])
  const insights = useMemo(() => getInsights(transactions), [transactions])

  const filteredTransactions = useMemo(
    () =>
      filterTransactions(transactions, {
        searchQuery,
        typeFilter,
        categoryFilter,
        sortBy,
        sortOrder,
      }),
    [transactions, searchQuery, typeFilter, categoryFilter, sortBy, sortOrder],
  )

  const hasFilters = Boolean(
    searchQuery || typeFilter !== 'all' || categoryFilter !== 'all' || sortBy !== 'date' || sortOrder !== 'desc',
  )

  const handleSubmitTransaction = (payload) => {
    if (editingTransaction) {
      updateTransaction(payload)
    } else {
      addTransaction(payload)
    }
    closeModal()
  }

  const handleDelete = (id) => {
    const confirmed = window.confirm('Delete this transaction? This action cannot be undone.')
    if (confirmed) deleteTransaction(id)
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen px-4 py-6 text-slate-900 transition-colors duration-300 dark:text-slate-100 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6">
          <Header
            selectedRole={selectedRole}
            darkMode={darkMode}
            onRoleChange={setSelectedRole}
            onThemeToggle={toggleDarkMode}
            onExportCsv={() => exportTransactionsAsCsv(transactions)}
            onExportJson={() => exportTransactionsAsJson(transactions)}
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <StatCard
              icon={Wallet}
              label="Total Balance"
              value={formatCurrency(summary.balance)}
              hint="Income minus expenses"
              tone="blue"
            />
            <StatCard
              icon={BanknoteArrowUp}
              label="Income"
              value={formatCurrency(summary.income)}
              hint="All income entries combined"
              tone="green"
            />
            <StatCard
              icon={BanknoteArrowDown}
              label="Expenses"
              value={formatCurrency(summary.expenses)}
              hint="All expense entries combined"
              tone="red"
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <BalanceTrendChart data={monthlyTrend} />
            <SpendingBreakdownChart data={categoryBreakdown} />
          </div>

          <SectionCard
            title="Transactions"
            subtitle="Search, filter, sort, and manage financial entries."
          >
            <TransactionsToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              typeFilter={typeFilter}
              onTypeChange={setTypeFilter}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              sortOrder={sortOrder}
              onSortOrderChange={setSortOrder}
              categories={categories}
              onReset={resetFilters}
              onAdd={openAddModal}
              canAdd={selectedRole === 'admin'}
            />

            <div className="mt-5">
              {filteredTransactions.length ? (
                <TransactionsTable
                  transactions={filteredTransactions}
                  selectedRole={selectedRole}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                />
              ) : (
                <EmptyState
                  title="No transactions found"
                  subtitle="Try changing the search text or filters to reveal matching results."
                  actionLabel={hasFilters ? 'Reset filters' : selectedRole === 'admin' ? 'Add transaction' : null}
                  onAction={hasFilters ? resetFilters : openAddModal}
                />
              )}
            </div>
          </SectionCard>

          <InsightsPanel insights={insights} />
        </div>

        <TransactionModal
          open={isModalOpen}
          mode={editingTransaction ? 'edit' : 'add'}
          transaction={editingTransaction}
          onClose={closeModal}
          onSubmit={handleSubmitTransaction}
        />
      </div>
    </div>
  )
}
