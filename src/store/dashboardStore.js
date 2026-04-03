import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialTransactions } from '../data/transactions'

const createId = () => `tx-${Math.random().toString(36).slice(2, 8)}-${Date.now()}`

export const useDashboardStore = create(
  persist(
    (set, get) => ({
      // Core data
      transactions: initialTransactions,

      // UI state
      selectedRole: 'viewer',
      darkMode: false,
      searchQuery: '',
      typeFilter: 'all',
      categoryFilter: 'all',
      sortBy: 'date',
      sortOrder: 'desc',
      isModalOpen: false,
      editingTransaction: null,

      // Role
      setSelectedRole: (role) => set({ selectedRole: role }),

      // Theme
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      setDarkMode: (value) => set({ darkMode: value }),

      // Filters
      setSearchQuery: (value) => set({ searchQuery: value }),
      setTypeFilter: (value) => set({ typeFilter: value }),
      setCategoryFilter: (value) => set({ categoryFilter: value }),
      setSortBy: (value) => set({ sortBy: value }),
      setSortOrder: (value) => set({ sortOrder: value }),
      resetFilters: () =>
        set({
          searchQuery: '',
          typeFilter: 'all',
          categoryFilter: 'all',
          sortBy: 'date',
          sortOrder: 'desc',
        }),

      // Modal
      openAddModal: () => set({ isModalOpen: true, editingTransaction: null }),
      openEditModal: (transaction) =>
        set({ isModalOpen: true, editingTransaction: transaction }),
      closeModal: () => set({ isModalOpen: false, editingTransaction: null }),

      // Transactions
      addTransaction: (payload) =>
        set((state) => ({
          transactions: [
            {
              ...payload,
              id: createId(),
              amount: Number(payload.amount),
            },
            ...state.transactions,
          ],
        })),

      updateTransaction: (payload) =>
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.id === payload.id
              ? { ...transaction, ...payload, amount: Number(payload.amount) }
              : transaction,
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((transaction) => transaction.id !== id),
        })),

      // Optional helper for a reset while presenting
      resetDemoData: () => set({ transactions: initialTransactions }),
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        selectedRole: state.selectedRole,
        darkMode: state.darkMode,
      }),
    },
  ),
)
