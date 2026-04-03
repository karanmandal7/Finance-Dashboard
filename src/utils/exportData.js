import { getExportFileName, toCsvRows } from './calculations'

export function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function exportTransactionsAsCsv(transactions) {
  const csv = toCsvRows(transactions)
  downloadTextFile(getExportFileName('transactions', 'csv'), csv, 'text/csv;charset=utf-8;')
}

export function exportTransactionsAsJson(transactions) {
  const json = JSON.stringify(transactions, null, 2)
  downloadTextFile(getExportFileName('transactions', 'json'), json, 'application/json;charset=utf-8;')
}
