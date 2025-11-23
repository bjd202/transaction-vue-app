import { defineStore } from 'pinia'

export const useTransactionStore = defineStore('transactions', {
  // 이 옵션이 Local Storage에 상태를 저장하고 불러오도록 지시합니다.
  persist: true,

  state: () => ({
    transactions: [],
    nextId: 1,
  }),

  actions: {
    addTransaction(transactionData) {
      this.transactions.push({
        ...transactionData,
        id: this.nextId,
      })

      this.nextId++
    },
    deleteTransaction(idToDelete) {
      this.transactions = this.transactions.filter((t) => t.id !== idToDelete)
    },
  },

  getters: {
    // 1. 카테고리별 지출 합계를 계산하는 Getter (파이 차트용)
    getExpenseByCategory: (state) => {
      const expensesMap = {}

      state.transactions
        .filter((t) => t.type === 'expense')
        .forEach((t) => {
          const amount = parseFloat(t.amount)
          expensesMap[t.category] = (expensesMap[t.category] || 0) + amount
        })

      return {
        labels: Object.keys(expensesMap),
        data: Object.values(expensesMap),
      }
    },
    // 2. 월별 수입 및 지출 합계를 계산하는 Getter (막대 차트용)
    getMonthlySummary: (state) => {
      const monthlyData = {} // { '2025-11': { income: 0, expense: 0 } } 형태

      state.transactions.forEach((t) => {
        const monthKey = t.date.substring(0, 7) // 'YYYY-MM' 형식

        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = { income: 0, expense: 0 }
        }

        if (t.type === 'income') {
          monthlyData[monthKey].income += parseFloat(t.amount)
        } else {
          monthlyData[monthKey].expense += parseFloat(t.amount)
        }
      })

      // Chart.js 형식으로 변환
      const months = Object.keys(monthlyData).sort()
      return {
        labels: months,
        income: months.map((m) => monthlyData[m].income),
        expense: months.map((m) => monthlyData[m].expense),
      }
    },
  },
})
