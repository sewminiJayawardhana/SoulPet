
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
    <main className="min-h-screen lg:h-screen lg:overflow-hidden grid lg:grid-cols-2 bg-white">

      {/* Left Image Section */}
      <div className="hidden lg:flex flex-col justify-center bg-soft-blue px-10 py-8 xl:px-14">

        <Link to="/" className="flex items-center gap-2.5 mb-5">
          <div className="bg-primary rounded-xl p-2 text-white">
            <PawPrint size={20} />
          </div>

          <span className="text-xl font-bold text-navy">
            Soul <span className="text-primary">Pet</span>
          </span>
        </Link>

        <img
          src="/images/auth-pets.jpg"
          alt="A dog and cat waiting for adoption"
          className="w-full h-[280px] xl:h-[340px] object-cover rounded-2xl"
        />

        <h2 className="text-2xl xl:text-3xl font-bold text-navy mt-5">
          Your forever friend is waiting.
        </h2>

        <p className="text-muted text-sm mt-2 leading-relaxed max-w-md">
          Every little paw deserves a loving home.
          Begin your adoption journey with Soul Pet.
        </p>

      </div>

      {/* Right Form Section */}
      <div className="flex items-center justify-center px-6 py-8 lg:overflow-y-auto">

        <div className="w-full max-w-sm">

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-primary-dark text-sm mb-5 hover:underline"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <h1 className="text-2xl xl:text-3xl font-bold text-navy mb-1.5">
            {title}
          </h1>

          <p className="text-muted text-sm mb-6">
            {subtitle}
          </p>

          {children}

        </div>

      </div>

    </main>
  )
}

export default AuthLayout
