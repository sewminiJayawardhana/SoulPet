import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, LogIn } from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { getErrorMessage } from '../utils/getErrorMessage'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const toast = useToast()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [errors, setErrors] = useState<
    Record<string, string>
  >({})

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}

    if (!email.trim()) {
      newErrors.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    setSubmitting(true)

    try {
      const user = await login(email.trim().toLowerCase(), password)
      toast.success('Signed in successfully!')
      navigate(
        user.role === 'shelter' || user.role === 'admin'
          ? '/shelter/dashboard'
          : '/'
      )
    } catch (err) {
      toast.error(getErrorMessage(err, 'Invalid email or password.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Sign in to continue your adoption journey."
    >

      <form onSubmit={handleSubmit} noValidate className="space-y-4">

        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={setEmail}
          icon={Mail}
          error={errors.email}
          autoComplete="email"
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={setPassword}
          icon={Lock}
          error={errors.password}
          autoComplete="current-password"
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 bg-primary-dark hover:bg-navy disabled:opacity-60 text-white py-2.5 rounded-full text-sm font-medium transition-colors"
        >
          <LogIn size={16} />
          {submitting ? 'Signing In...' : 'Sign In'}
        </button>

      </form>

      <p className="text-center text-sm text-muted mt-5">
        Don't have an account?{' '}

        <Link
          to="/register"
          className="text-primary-dark font-semibold hover:underline"
        >
          Create Account
        </Link>

      </p>

    </AuthLayout>
  )
}

export default LoginPage
