import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react'
import './Toast.css'

export default function Toast({ message, type = 'success', onClose }) {
  const icons = {
    success: <CheckCircle2 size={20} />,
    error: <AlertCircle size={20} />,
    info: <Info size={20} />,
    warning: <AlertCircle size={20} />,
  }

  return (
    <div className={`toast toast-${type} slide-up`}>
      <div className="toast-content">
        <span className="toast-icon">{icons[type]}</span>
        <span className="toast-message">{message}</span>
      </div>
      <button className="toast-close" onClick={onClose} aria-label="Close">
        <X size={18} />
      </button>
    </div>
  )
}
