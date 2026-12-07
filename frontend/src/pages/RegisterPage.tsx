
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  UserRound,
  Mail,
  Lock,
  House,
  UserPlus,
} from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import type {
  RegisterFormData,
  UserRole,
} from '../types/auth'

const RegisterPage = () => {
  const [form, setForm] = useState<RegisterFormData>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'adopter',
    shelterName: '',
  })

  const [errors, setErrors] = useState<
    Record<string, string>
  >({})

  const [message, setMessage] = useState('')

  const updateField = <K extends keyof RegisterFormData>(
    field: K,
    value: RegisterFormData[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setMessage('')

    const newErrors: Record<string, string> = {}

    if (!form.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (form.password.length < 8) {
      newErrors.password =
        'Password must contain at least 8 characters'
    }

    if (
      !form.confirmPassword ||
      form.password !== form.confirmPassword
    ) {
      newErrors.confirmPassword = 'Passwords must match'
    }

    if (
      form.role === 'shelter' &&
      !form.shelterName.trim()
    ) {
      newErrors.shelterName = 'Shelter name is required'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    // Registration API will be connected later
    setMessage(
      'Validation completed. Registration API is not connected yet.'
    )
  }

  const roles = [
    {
      value: 'adopter' as UserRole,
      title: 'Adopter',
      description: 'Find a companion',
      icon: UserRound,
    },
    {
      value: 'shelter' as UserRole,
      title: 'Shelter',
      description: 'Find homes for pets',
      icon: House,
    },
  ]

  return (
    <AuthLayout
      title="Join Soul Pet"
      subtitle="Start your journey towards a loving forever home."
    >

      <form onSubmit={handleSubmit} noValidate className="space-y-5">

        {/* Role Selection */}
        <div>

          <p className="text-sm font-medium text-navy mb-3">
            I want to join as
          </p>

          <div className="grid grid-cols-2 gap-3">

            {roles.map((role) => {
              const Icon = role.icon

              return (
                <button
                  key={role.value}
                  type="button"
                  aria-pressed={form.role === role.value}
                  onClick={() => updateField('role', role.value)}
                  className={`border rounded-2xl p-4 text-center transition-colors ${
                    form.role === role.value
                      ? 'bg-soft-blue border-primary'
                      : 'bg-white border-border hover:bg-page-bg'
                  }`}
                >
                  <Icon
                    size={25}
                    className="text-primary mx-auto mb-2"
                  />

                  <p className="font-semibold text-navy">
                    {role.title}
                  </p>

                  <p className="text-xs text-muted mt-1">
                    {role.description}
                  </p>
                </button>
              )
            })}

          </div>

        </div>

        <AuthInput
          label="Full Name"
          name="fullName"
          placeholder="Enter your full name"
          value={form.fullName}
          onChange={(value) => updateField('fullName', value)}
          icon={UserRound}
          error={errors.fullName}
          autoComplete="name"
        />

        {form.role === 'shelter' && (
          <AuthInput
            label="Shelter Name"
            name="shelterName"
            placeholder="Enter your shelter name"
            value={form.shelterName}
            onChange={(value) =>
              updateField('shelterName', value)
            }
            icon={House}
            error={errors.shelterName}
          />
        )}

        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={(value) => updateField('email', value)}
          icon={Mail}
          error={errors.email}
          autoComplete="email"
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Create a password"
          value={form.password}
          onChange={(value) => updateField('password', value)}
          icon={Lock}
          error={errors.password}
          autoComplete="new-password"
        />

        <AuthInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          value={form.confirmPassword}
          onChange={(value) =>
            updateField('confirmPassword', value)
          }
          icon={Lock}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-primary-dark hover:bg-navy text-white py-3.5 rounded-full font-medium"
        >
          <UserPlus size={20} />
          Create Account
        </button>

        {message && (
          <p role="status" className="bg-soft-blue rounded-xl p-4 text-sm text-primary-dark">
            {message}
          </p>
        )}

      </form>

      <p className="text-center text-sm text-muted mt-7">
        Already have an account?{' '}

        <Link
          to="/login"
          className="font-semibold text-primary-dark"
        >
          Sign In
        </Link>

      </p>

    </AuthLayout>
  )
}

export default RegisterPage
