import { Menu } from 'lucide-react'
import './Header.css'

export default function Header({
  isDarkMode,
  onToggleDarkMode,
  onToggleSidebar,
  isSidebarOpen,
}) {
  return (
    <header className="header">
      <button
        className="menu-toggle"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        <Menu size={24} />
      </button>
      <div className="header-title">
        <h1>Expense Tracker</h1>
      </div>
      <div className="header-actions">
        <p className="date-display">
          {new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>
    </header>
  )
}
