import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function PasswordField({ placeholder, value, onChange, autoComplete, required = false, minLength, className = '' }) {
  const [visible, setVisible] = useState(false)
  return <div className={`login-input password-input ${className}`}>
    <input
      type={visible ? 'text' : 'password'}
      placeholder={placeholder}
      aria-label={placeholder}
      autoComplete={autoComplete}
      required={required}
      minLength={minLength}
      value={value}
      onChange={onChange}
    />
    <button
      className="password-toggle"
      type="button"
      aria-label={visible ? 'Hide password' : 'Show password'}
      title={visible ? 'Hide password' : 'Show password'}
      onClick={() => setVisible(current => !current)}
    >
      {visible ? <EyeOff size={19} /> : <Eye size={19} />}
    </button>
  </div>
}
