import { useState } from 'react'
import { Edit2, Trash2, Plus, Search } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { TextInput, Select, Textarea } from '../components/ui/Input'
import { useTransactions } from '../hooks/useLocalStorage'
import { useToast } from '../context/ToastContext'
import {
  CATEGORIES,
  formatCurrency,
  formatDate,
  getCategoryIcon,
  getCategoryLabel,
  filterTransactions,
} from '../utils/helpers'
import './Transactions.css'

export default function Transactions() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction, deleteAllTransactions } = useTransactions()
  const { showToast } = useToast()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    title: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  })

  const filteredTransactions = filterTransactions(transactions, {
    searchQuery,
    type: filterType,
    category: filterCategory,
    startDate,
    endDate,
  })

  const validateForm = () => {
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.amount || formData.amount <= 0) newErrors.amount = 'Valid amount is required'
    if (!formData.category) newErrors.category = 'Category is required'
    if (!formData.date) newErrors.date = 'Date is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (!validateForm()) return

    try {
      if (editingId) {
        updateTransaction(editingId, {
          ...formData,
          amount: parseFloat(formData.amount),
        })
        showToast('Transaction updated successfully', 'success')
        setEditingId(null)
      } else {
        addTransaction({
          ...formData,
          amount: parseFloat(formData.amount),
        })
        showToast('Transaction added successfully', 'success')
      }

      setFormData({
        type: 'expense',
        amount: '',
        category: '',
        title: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
      })
      setIsModalOpen(false)
    } catch (error) {
      showToast('Error saving transaction', 'error')
    }
  }

  const handleEdit = (transaction) => {
    setEditingId(transaction.id)
    setFormData({
      type: transaction.type,
      amount: transaction.amount.toString(),
      category: transaction.category,
      title: transaction.title,
      date: transaction.date,
      notes: transaction.notes || '',
    })
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id)
      showToast('Transaction deleted successfully', 'success')
    }
  }

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all transactions? This cannot be undone.')) {
      deleteAllTransactions()
      showToast('All transactions cleared', 'success')
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingId(null)
    setFormData({
      type: 'expense',
      amount: '',
      category: '',
      title: '',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    })
    setErrors({})
  }

  return (
    <div className="transactions-page">
      <div className="page-header">
        <div>
          <h1>Transactions</h1>
          <p className="page-subtitle">Manage your income and expenses</p>
        </div>
        <div className="header-actions">
          <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>
            <Plus size={20} />
            Add Transaction
          </Button>
          {transactions.length > 0 && (
            <Button variant="danger" size="md" onClick={handleClearAll}>
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <Card className="filters-card">
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Search</label>
            <div className="search-input">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="filter-group">
            <label className="filter-label">Type</label>
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Category</label>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <label className="filter-label">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                setSearchQuery('')
                setFilterType('')
                setFilterCategory('')
                setStartDate('')
                setEndDate('')
              }}
            >
              Reset Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Transactions List */}
      <Card>
        {filteredTransactions.length > 0 ? (
          <div className="transactions-table">
            <div className="table-header">
              <div className="col-date">Date</div>
              <div className="col-title">Title</div>
              <div className="col-category">Category</div>
              <div className="col-type">Type</div>
              <div className="col-amount">Amount</div>
              <div className="col-actions">Actions</div>
            </div>
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="table-row">
                <div className="col-date">{formatDate(transaction.date)}</div>
                <div className="col-title">
                  <span className="category-icon">{getCategoryIcon(transaction.category)}</span>
                  <span>{transaction.title}</span>
                </div>
                <div className="col-category">{getCategoryLabel(transaction.category)}</div>
                <div className="col-type">
                  <span className={`badge badge-${transaction.type}`}>
                    {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                  </span>
                </div>
                <div className={`col-amount amount-${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </div>
                <div className="col-actions">
                  <button
                    className="action-btn edit"
                    onClick={() => handleEdit(transaction)}
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    className="action-btn delete"
                    onClick={() => handleDelete(transaction.id)}
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No transactions found. Try adjusting your filters or add a new transaction.</p>
          </div>
        )}
      </Card>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingId ? 'Edit Transaction' : 'Add Transaction'}
        size="md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
          }}
        >
          <div className="form-row">
            <div style={{ flex: 1 }}>
              <label className="form-label">Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="form-select"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <TextInput
                label="Amount *"
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                error={errors.amount}
              />
            </div>
          </div>

          <Select
            label="Category *"
            options={CATEGORIES}
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            error={errors.category}
          />

          <TextInput
            label="Title *"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            error={errors.title}
            placeholder="e.g., Grocery shopping"
          />

          <TextInput
            label="Date *"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            error={errors.date}
          />

          <Textarea
            label="Notes"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Add any notes about this transaction..."
            rows={3}
          />

          <div className="modal-actions">
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingId ? 'Update' : 'Add'} Transaction
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
