
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, LogIn } from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'
import AuthInput from '../components/auth/AuthInput'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [errors, setErrors] = useState<
    Record<string, string>
  >({})

  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setMessage('')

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

    // Backend authentication will be added later
    setMessage(
      'Validation completed. Authentication API is not connected yet.'
    )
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
          className="w-full flex items-center justify-center gap-2 bg-primary-dark hover:bg-navy text-white py-2.5 rounded-full text-sm font-medium transition-colors"
        >
          <LogIn size={16} />
          Sign In
        </button>

        {message && (
          <p role="status" className="bg-soft-blue text-primary-dark rounded-xl p-3 text-xs">
            {message}
          </p>
        )}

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
