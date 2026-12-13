
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface AuthInputProps {
  label: string
  name: string
  type?: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  icon: LucideIcon
  error?: string
  autoComplete?: string
}

const AuthInput = ({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  icon: Icon,
  error,
  autoComplete,
}: AuthInputProps) => {
  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === 'password'

  return (
    <div>

      <label
        htmlFor={name}
        className="block text-sm font-medium text-navy mb-1.5"
      >
        {label}
      </label>

      <div className="relative">

        <Icon
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          id={name}
          name={name}
          type={isPassword && showPassword ? 'text' : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full rounded-xl border bg-white pl-10 pr-10 py-2.5 outline-none text-sm transition-colors ${
            error
              ? 'border-red-400'
              : 'border-border focus:border-primary'
          }`}
        />

        {isPassword && (
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}

      </div>

      {error && (
        <p id={`${name}-error`} className="text-red-500 text-xs mt-1.5">
          {error}
        </p>
      )}

    </div>
  )
}

export default AuthInput
