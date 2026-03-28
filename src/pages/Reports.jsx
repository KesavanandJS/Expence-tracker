import { useState } from 'react'
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Download } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useTransactions } from '../hooks/useLocalStorage'
import { useToast } from '../context/ToastContext'
import {
  calculateTotals,
  getMonthlyData,
  getCategoryData,
  exportToCSV,
  formatCurrency,
} from '../utils/helpers'
import './Reports.css'

export default function Reports() {
  const { transactions } = useTransactions()
  const { showToast } = useToast()
  const { totalIncome, totalExpense } = calculateTotals(transactions)
  const monthlyData = getMonthlyData(transactions)
  const categoryData = getCategoryData(transactions)

  const handleExport = () => {
    if (transactions.length === 0) {
      showToast('No transactions to export', 'warning')
      return
    }
    exportToCSV(transactions)
    showToast('Transactions exported to CSV', 'success')
  }

  const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6']

  const incomeVsExpense = [
    { name: 'Income', value: totalIncome },
    { name: 'Expenses', value: totalExpense },
  ]

  return (
    <div className="reports-page">
      <div className="page-header">
        <div>
          <h1>Reports & Insights</h1>
          <p className="page-subtitle">Analyze your spending patterns and financial trends</p>
        </div>
        <Button variant="primary" size="md" onClick={handleExport}>
          <Download size={20} />
          Export CSV
        </Button>
      </div>

      {transactions.length === 0 ? (
        <Card>
          <div className="empty-state">
            <p>No data available. Add transactions to see insights.</p>
          </div>
        </Card>
      ) : (
        <>
          {/* Income vs Expense Summary */}
          <div className="charts-grid">
            <Card>
              <h3>Income vs Expenses</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={incomeVsExpense}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) =>
                        `${name}: ${formatCurrency(value)}`
                      }
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      <Cell fill="#10b981" />
                      <Cell fill="#ef4444" />
                    </Pie>
                    <Tooltip
                      formatter={(value) => formatCurrency(value)}
                      contentStyle={{
                        backgroundColor: 'var(--color-light-bg)',
                        border: '1px solid var(--color-light-border)',
                        borderRadius: '6px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Category Breakdown */}
            {categoryData.length > 0 && (
              <Card>
                <h3>Expense by Category</h3>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) =>
                          `${name.split(' ')[0]}: ${formatCurrency(value)}`
                        }
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => formatCurrency(value)}
                        contentStyle={{
                          backgroundColor: 'var(--color-light-bg)',
                          border: '1px solid var(--color-light-border)',
                          borderRadius: '6px',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            )}
          </div>

          {/* Monthly Trend */}
          {monthlyData.length > 0 && (
            <Card>
              <h3>Monthly Trend</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart
                    data={monthlyData}
                    margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-light-border)" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => formatCurrency(value)}
                      contentStyle={{
                        backgroundColor: 'var(--color-light-bg)',
                        border: '1px solid var(--color-light-border)',
                        borderRadius: '6px',
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="income"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ fill: '#10b981', r: 4 }}
                      name="Income"
                    />
                    <Line
                      type="monotone"
                      dataKey="expense"
                      stroke="#ef4444"
                      strokeWidth={2}
                      dot={{ fill: '#ef4444', r: 4 }}
                      name="Expenses"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          )}

          {/* Summary Cards */}
          <div className="summary-grid">
            <Card>
              <div className="summary-item">
                <h4>Total Income</h4>
                <p className="summary-value income">{formatCurrency(totalIncome)}</p>
              </div>
            </Card>
            <Card>
              <div className="summary-item">
                <h4>Total Expenses</h4>
                <p className="summary-value expense">{formatCurrency(totalExpense)}</p>
              </div>
            </Card>
            <Card>
              <div className="summary-item">
                <h4>Net Balance</h4>
                <p className={`summary-value ${totalIncome - totalExpense >= 0 ? 'positive' : 'negative'}`}>
                  {formatCurrency(totalIncome - totalExpense)}
                </p>
              </div>
            </Card>
            <Card>
              <div className="summary-item">
                <h4>Savings Rate</h4>
                <p className="summary-value">
                  {totalIncome > 0
                    ? `${((((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1))}%`
                    : 'N/A'}
                </p>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
