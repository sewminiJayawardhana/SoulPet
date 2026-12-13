
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  UserRound,
  Mail,
  Lock,
  House,
  UserPlus,
} from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import { useAuth } from '../context/AuthContext'
import type {
  RegisterFormData,
  UserRole,
} from '../types/auth'

const RegisterPage = () => {
  const navigate = useNavigate()
  const { register } = useAuth()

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

  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState('')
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setMessage('')
    setApiError('')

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

    setSubmitting(true)

    try {
      const user = await register({
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: form.role,
        ...(form.role === 'shelter'
          ? { shelterName: form.shelterName.trim() }
          : {}),
      })

      setMessage('Account created successfully. Redirecting...')
      setTimeout(
        () =>
          navigate(
            user.role === 'shelter' || user.role === 'admin'
              ? '/shelter/dashboard'
              : '/'
          ),
        800
      )
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const resMessage = err.response?.data?.message
        setApiError(
          Array.isArray(resMessage)
            ? resMessage.join('. ')
            : (resMessage ?? 'Registration failed. Please check your details.')
        )
      } else {
        setApiError('Unable to create account. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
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

      <form onSubmit={handleSubmit} noValidate className="space-y-3">

        {/* Role Selection */}
        <div>

          <p className="text-xs font-medium text-navy mb-1.5">
            I want to join as
          </p>

          <div className="grid grid-cols-2 gap-2.5">

            {roles.map((role) => {
              const Icon = role.icon

              return (
                <button
                  key={role.value}
                  type="button"
                  aria-pressed={form.role === role.value}
                  onClick={() => updateField('role', role.value)}
                  className={`border rounded-xl px-3 py-2 flex items-center gap-2.5 text-left transition-colors ${
                    form.role === role.value
                      ? 'bg-soft-blue border-primary'
                      : 'bg-white border-border hover:bg-page-bg'
                  }`}
                >
                  <Icon
                    size={18}
                    className="text-primary shrink-0"
                  />

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy leading-tight">
                      {role.title}
                    </p>

                    <p className="text-[11px] text-muted leading-tight mt-0.5 truncate">
                      {role.description}
                    </p>
                  </div>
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
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 bg-primary-dark hover:bg-navy disabled:opacity-60 text-white py-2.5 rounded-full text-sm font-medium transition-colors"
        >
          <UserPlus size={16} />
          {submitting ? 'Creating Account...' : 'Create Account'}
        </button>

        {apiError && (
          <p role="alert" className="bg-red-50 rounded-xl p-3 text-xs text-red-600">
            {apiError}
          </p>
        )}

        {message && (
          <p role="status" className="bg-soft-blue rounded-xl p-3 text-xs text-primary-dark">
            {message}
          </p>
        )}

      </form>

      <p className="text-center text-sm text-muted mt-4">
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
