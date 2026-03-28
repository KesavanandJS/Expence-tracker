import './Input.css'

export function TextInput({
  label,
  type = 'text',
  placeholder,
  error,
  required,
  ...props
}) {
  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        className={`form-input ${error ? 'input-error' : ''}`}
        {...props}
      />
      {error && <span className="form-error">{error}</span>}
    </div>
  )
}

export function Select({
  label,
  options,
  error,
  required,
  ...props
}) {
  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <select className={`form-select ${error ? 'input-error' : ''}`} {...props}>
        <option value="">Select {label?.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="form-error">{error}</span>}
    </div>
  )
}

export function Textarea({
  label,
  placeholder,
  error,
  required,
  rows = 4,
  ...props
}) {
  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <textarea
        placeholder={placeholder}
        rows={rows}
        className={`form-textarea ${error ? 'input-error' : ''}`}
        {...props}
      ></textarea>
      {error && <span className="form-error">{error}</span>}
    </div>
  )
}
