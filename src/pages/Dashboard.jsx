import { useState } from 'react'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useTransactions } from '../hooks/useLocalStorage'
import { calculateTotals, getRecentTransactions, formatCurrency, formatDate, getCategoryIcon } from '../utils/helpers'
import './Dashboard.css'

export default function Dashboard() {
  const { transactions } = useTransactions()
  const { totalIncome, totalExpense } = calculateTotals(transactions)
  const balance = totalIncome - totalExpense
  const recentTransactions = getRecentTransactions(transactions, 5)

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back! Here's your financial overview.</p>
      </div>

      {/* Overview Cards */}
      <div className="overview-grid">
        <Card className="overview-card balance-card">
          <div className="card-icon balance-icon">
            <Wallet size={24} />
          </div>
          <div className="card-content">
            <p className="card-label">Total Balance</p>
            <p className={`card-value ${balance < 0 ? 'negative' : ''}`}>
              {formatCurrency(balance)}
            </p>
          </div>
        </Card>

        <Card className="overview-card income-card">
          <div className="card-icon income-icon">
            <TrendingUp size={24} />
          </div>
          <div className="card-content">
            <p className="card-label">Total Income</p>
            <p className="card-value">{formatCurrency(totalIncome)}</p>
          </div>
        </Card>

        <Card className="overview-card expense-card">
          <div className="card-icon expense-icon">
            <TrendingDown size={24} />
          </div>
          <div className="card-content">
            <p className="card-label">Total Expenses</p>
            <p className="card-value">{formatCurrency(totalExpense)}</p>
          </div>
        </Card>
      </div>

      {/* Recent Transactions */}
      <div className="recent-section">
        <Card>
          <div className="section-header">
            <div>
              <h2>Recent Transactions</h2>
              <p className="section-subtitle">
                {recentTransactions.length === 0
                  ? 'No transactions yet'
                  : `Last ${recentTransactions.length} transactions`}
              </p>
            </div>
            <Button variant="secondary" size="sm">
              View All
            </Button>
          </div>

          {recentTransactions.length > 0 ? (
            <div className="transactions-list">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="transaction-item">
                  <div className="transaction-icon">{getCategoryIcon(transaction.category)}</div>
                  <div className="transaction-info">
                    <p className="transaction-title">{transaction.title}</p>
                    <p className="transaction-date">{formatDate(transaction.date)}</p>
                  </div>
                  <div
                    className={`transaction-amount ${
                      transaction.type === 'income' ? 'income' : 'expense'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No transactions yet. Start by adding your first transaction!</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
