import { Menu, BarChart3, Wallet, FileText } from 'lucide-react'
import Button from '../ui/Button'
import './Sidebar.css'

export default function Sidebar({
  currentPage,
  setCurrentPage,
  isOpen,
  isDarkMode,
  onToggleDarkMode,
  onNavigate,
}) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'transactions', label: 'Transactions', icon: Wallet },
    { id: 'reports', label: 'Reports', icon: FileText },
  ]

  const handleNavigation = (pageId) => {
    setCurrentPage(pageId)
    if (onNavigate) {
      onNavigate()
    }
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <div className="logo">
          <BarChart3 size={24} />
          {isOpen && <span>ExpenseTracker</span>}
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNavigation(item.id)}
              title={!isOpen ? item.label : ''}
            >
              <Icon size={20} />
              {isOpen && <span>{item.label}</span>}
            </button>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleDarkMode}
          className="dark-toggle"
        >
          {isDarkMode ? '☀️' : '🌙'}
          {isOpen && <span>{isDarkMode ? 'Light' : 'Dark'}</span>}
        </Button>
      </div>
    </aside>
  )
}
