
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PawPrint, ArrowLeft } from 'lucide-react'

interface AuthLayoutProps {
  children: ReactNode
  title: string
  subtitle: string
}

const AuthLayout = ({
  children,
  title,
  subtitle,
}: AuthLayoutProps) => {
  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-white">

      {/* Left Image Section */}
      <div className="hidden lg:flex flex-col justify-center bg-soft-blue p-12 xl:p-20">

        <Link to="/" className="flex items-center gap-3 mb-8">
          <div className="bg-primary rounded-2xl p-3 text-white">
            <PawPrint size={28} />
          </div>

          <span className="text-3xl font-bold text-navy">
            Soul <span className="text-primary">Pet</span>
          </span>
        </Link>

        <img
          src="/images/auth-pets.jpg"
          alt="A dog and cat waiting for adoption"
          className="w-full h-[420px] object-cover rounded-3xl"
        />

        <h2 className="text-4xl font-bold text-navy mt-8">
          Your forever friend is waiting.
        </h2>

        <p className="text-muted mt-4 leading-relaxed">
          Every little paw deserves a loving home.
          Begin your adoption journey with Soul Pet.
        </p>

      </div>

      {/* Right Form Section */}
      <div className="flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary-dark text-sm mb-8"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <h1 className="text-4xl font-bold text-navy mb-3">
            {title}
          </h1>

          <p className="text-muted mb-8">
            {subtitle}
          </p>

          {children}

        </div>

      </div>

    </main>
  )
}

export default AuthLayout
