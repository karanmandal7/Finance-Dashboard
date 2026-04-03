import { differenceInCalendarMonths, parseISO } from 'date-fns'
import { formatCurrency, getMonthKey, getMonthName } from './formatters'

export function calculateSummary(transactions) {
  const income = transactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + Number(tx.amount), 0)

  const expenses = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + Number(tx.amount), 0)

  return {
    income,
    expenses,
    balance: income - expenses,
  }
}

export function buildMonthlyTrend(transactions) {
  const map = new Map()

  transactions.forEach((tx) => {
    const key = getMonthKey(tx.date)
    const existing = map.get(key) || { month: getMonthName(tx.date), income: 0, expense: 0 }
    if (tx.type === 'income') existing.income += Number(tx.amount)
    if (tx.type === 'expense') existing.expense += Number(tx.amount)
    map.set(key, existing)
  })

  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => ({
      key,
      month: value.month,
      income: value.income,
      expense: value.expense,
      balance: value.income - value.expense,
    }))
}

export function buildCategoryBreakdown(transactions) {
  const map = new Map()

  transactions
    .filter((tx) => tx.type === 'expense')
    .forEach((tx) => {
      const existing = map.get(tx.category) || 0
      map.set(tx.category, existing + Number(tx.amount))
    })

  return [...map.entries()]
    .map(([category, value]) => ({ category, amount: value }))
    .sort((a, b) => b.amount - a.amount)
}

export function getCategoryOptions(transactions) {
  return ['All', ...new Set(transactions.map((tx) => tx.category))]
}

export function getHighestSpendingCategory(transactions) {
  const breakdown = buildCategoryBreakdown(transactions)
  if (!breakdown.length) return null
  return breakdown[0]
}

export function getMonthlyComparison(transactions) {
  const trend = buildMonthlyTrend(transactions)
  if (trend.length < 2) return { current: trend.at(-1) || null, previous: null, change: 0 }

  const current = trend.at(-1)
  const previous = trend.at(-2)
  const currentNet = current.income - current.expense
  const previousNet = previous.income - previous.expense
  const change = previousNet === 0 ? 100 : ((currentNet - previousNet) / Math.abs(previousNet)) * 100

  return { current, previous, change }
}

export function getInsights(transactions) {
  const summary = calculateSummary(transactions)
  const highest = getHighestSpendingCategory(transactions)
  const comparison = getMonthlyComparison(transactions)

  const sortedByDate = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date))
  const latestMonthKey = sortedByDate[0] ? getMonthKey(sortedByDate[0].date) : null
  const latestMonthTransactions = latestMonthKey
    ? transactions.filter((tx) => getMonthKey(tx.date) === latestMonthKey)
    : []

  const monthlyExpense = latestMonthTransactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + Number(tx.amount), 0)

  const monthlyIncome = latestMonthTransactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + Number(tx.amount), 0)

  const usefulObservation =
    monthlyIncome >= monthlyExpense
      ? `Income is currently healthier than expenses in ${comparison.current?.month || 'the latest month'}.`
      : `Expenses are currently stronger than income in ${comparison.current?.month || 'the latest month'}.`

  return {
    highest,
    comparison,
    usefulObservation,
    summary,
    latestMonthTransactions,
  }
}

export function sortTransactions(transactions, sortBy, sortOrder) {
  const sorted = [...transactions]

  sorted.sort((a, b) => {
    let result = 0

    if (sortBy === 'date') {
      result = new Date(a.date) - new Date(b.date)
    }

    if (sortBy === 'amount') {
      result = Number(a.amount) - Number(b.amount)
    }

    if (sortBy === 'category') {
      result = a.category.localeCompare(b.category)
    }

    return sortOrder === 'asc' ? result : -result
  })

  return sorted
}

export function filterTransactions(transactions, filters) {
  const { searchQuery, typeFilter, categoryFilter, sortBy, sortOrder } = filters

  const filtered = transactions.filter((tx) => {
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      tx.description.toLowerCase().includes(query) ||
      tx.category.toLowerCase().includes(query) ||
      tx.type.toLowerCase().includes(query)

    const matchesType = typeFilter === 'all' || tx.type === typeFilter
    const matchesCategory = categoryFilter === 'all' || tx.category === categoryFilter

    return matchesSearch && matchesType && matchesCategory
  })

  return sortTransactions(filtered, sortBy, sortOrder)
}

export function getExportFileName(prefix, extension) {
  const now = new Date()
  const stamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')

  return `${prefix}-${stamp}.${extension}`
}

export function formatMonthlyComparisonLabel(change) {
  if (change > 0) return `up ${change.toFixed(1)}%`
  if (change < 0) return `down ${Math.abs(change).toFixed(1)}%`
  return 'no change'
}

export function getMonthWiseTotals(transactions) {
  const map = new Map()

  transactions.forEach((tx) => {
    const key = getMonthKey(tx.date)
    const current = map.get(key) || { month: getMonthName(tx.date), income: 0, expense: 0 }

    if (tx.type === 'income') current.income += Number(tx.amount)
    if (tx.type === 'expense') current.expense += Number(tx.amount)

    map.set(key, current)
  })

  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => ({
      key,
      month: value.month,
      income: value.income,
      expense: value.expense,
      balance: value.income - value.expense,
    }))
}

export function toCsvRows(transactions) {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount']
  const rows = transactions.map((tx) => [tx.date, tx.description, tx.category, tx.type, tx.amount])
  return [headers, ...rows]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
    .join('\n')
}

export function getReadableCurrency(amount) {
  return formatCurrency(Number(amount))
}

export function getPreviousMonthKey(monthKey) {
  const date = parseISO(`${monthKey}-01`)
  date.setMonth(date.getMonth() - 1)
  return date.toISOString().slice(0, 7)
}

export function getMonthNameFromKey(monthKey) {
  return getMonthName(`${monthKey}-01`)
}

export function percentageChange(current, previous) {
  if (previous === 0) return current === 0 ? 0 : 100
  return ((current - previous) / Math.abs(previous)) * 100
}

export function getTransactionsByMonth(transactions, monthKey) {
  return transactions.filter((tx) => getMonthKey(tx.date) === monthKey)
}

export function getCurrentAndPreviousMonthTotals(transactions) {
  const monthWise = getMonthWiseTotals(transactions)
  const current = monthWise.at(-1) || null
  const previous = monthWise.at(-2) || null

  return {
    current,
    previous,
    currentKey: current?.key || null,
    previousKey: previous?.key || null,
    expenseChange: previous ? percentageChange(current.expense, previous.expense) : 0,
    balanceChange: previous ? percentageChange(current.balance, previous.balance) : 0,
  }
}
