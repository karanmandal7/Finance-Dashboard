import { format, parseISO } from 'date-fns'

export const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatCurrency(value) {
  return currencyFormatter.format(value || 0)
}

export function formatDate(dateString) {
  try {
    return format(parseISO(dateString), 'dd MMM, yyyy')
  } catch {
    return dateString
  }
}

export function formatMonthLabel(dateString) {
  try {
    return format(parseISO(`${dateString}-01`), 'MMM yyyy')
  } catch {
    return dateString
  }
}

export function getMonthKey(dateString) {
  return dateString.slice(0, 7)
}

export function getMonthName(dateString) {
  try {
    return format(parseISO(`${getMonthKey(dateString)}-01`), 'MMM')
  } catch {
    return getMonthKey(dateString)
  }
}
