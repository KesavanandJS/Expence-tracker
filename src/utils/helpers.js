export const CATEGORIES = [
  { id: 'food', label: 'Food & Dining', icon: '🍽️' },
  { id: 'transport', label: 'Transport', icon: '🚗' },
  { id: 'utilities', label: 'Utilities', icon: '💡' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️' },
  { id: 'health', label: 'Health & Medical', icon: '🏥' },
  { id: 'education', label: 'Education', icon: '📚' },
  { id: 'bills', label: 'Bills & Fees', icon: '📄' },
  { id: 'salary', label: 'Salary', icon: '💰' },
  { id: 'investment', label: 'Investment', icon: '📈' },
  { id: 'other', label: 'Other', icon: '📌' },
]

export const TRANSACTION_TYPES = [
  { id: 'income', label: 'Income', color: '#10b981' },
  { id: 'expense', label: 'Expense', color: '#ef4444' },
]

export const getCategoryLabel = (categoryId) => {
  return CATEGORIES.find((c) => c.id === categoryId)?.label || 'Other'
}

export const getCategoryIcon = (categoryId) => {
  return CATEGORIES.find((c) => c.id === categoryId)?.icon || '📌'
}

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount)
}

export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export const formatDateForInput = (dateString) => {
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const calculateTotals = (transactions) => {
  return transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === 'income') {
        acc.totalIncome += transaction.amount
      } else {
        acc.totalExpense += transaction.amount
      }
      return acc
    },
    { totalIncome: 0, totalExpense: 0 }
  )
}

export const filterTransactions = (
  transactions,
  { startDate, endDate, category, type, searchQuery }
) => {
  return transactions.filter((transaction) => {
    // Date range filter
    if (startDate || endDate) {
      const transactionDate = new Date(transaction.date)
      if (startDate && transactionDate < new Date(startDate)) return false
      if (endDate) {
        const endDateTime = new Date(endDate)
        endDateTime.setHours(23, 59, 59, 999)
        if (transactionDate > endDateTime) return false
      }
    }

    // Category filter
    if (category && transaction.category !== category) return false

    // Type filter
    if (type && transaction.type !== type) return false

    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const matchesTitle = transaction.title.toLowerCase().includes(query)
      const matchesNotes = transaction.notes?.toLowerCase().includes(query) || false
      if (!matchesTitle && !matchesNotes) return false
    }

    return true
  })
}

export const getMonthlyData = (transactions) => {
  const monthlyData = {}

  transactions.forEach((transaction) => {
    const date = new Date(transaction.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      '0'
    )}`

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { income: 0, expense: 0 }
    }

    if (transaction.type === 'income') {
      monthlyData[monthKey].income += transaction.amount
    } else {
      monthlyData[monthKey].expense += transaction.amount
    }
  })

  return Object.entries(monthlyData)
    .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
    .map(([month, data]) => ({
      month: new Date(month + '-01').toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
      income: data.income,
      expense: data.expense,
    }))
}

export const getCategoryData = (transactions) => {
  const categoryData = {}

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((transaction) => {
      const category = getCategoryLabel(transaction.category)
      categoryData[category] = (categoryData[category] || 0) + transaction.amount
    })

  return Object.entries(categoryData).map(([name, value]) => ({
    name,
    value,
  }))
}

export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Type', 'Category', 'Amount', 'Title', 'Notes']
  const rows = transactions.map((t) => [
    formatDate(t.date),
    t.type.toUpperCase(),
    getCategoryLabel(t.category),
    t.amount,
    t.title,
    t.notes || '',
  ])

  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      row
        .map((cell) => {
          if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"'))) {
            return `"${cell.replace(/"/g, '""')}"`
          }
          return cell
        })
        .join(',')
    ),
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv' })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `transactions-${new Date().getTime()}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}

export const getRecentTransactions = (transactions, limit = 5) => {
  return transactions.slice(0, limit)
}
