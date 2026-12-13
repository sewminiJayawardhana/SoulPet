import type { ReactNode } from 'react'
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'

import { useAuth } from '../../context/AuthContext'
import type { AccountRole } from '../../types/auth'

interface ProtectedRouteProps {
  allowedRoles?: AccountRole[]
  children?: ReactNode
}

const ProtectedRoute = ({
  allowedRoles,
  children,
}: ProtectedRouteProps) => {
  const { user, isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-page-bg">
        <p className="text-sm text-muted">Checking session...</p>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <section className="min-h-[60vh] flex items-center justify-center bg-page-bg px-4">
        <div className="bg-white border border-border rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert size={24} />
          </div>

          <h1 className="text-xl font-bold text-navy mb-2">
            Access Denied
          </h1>

          <p className="text-sm text-muted mb-6">
            You do not have permission to view this page.
          </p>

          <Link
            to="/"
            className="inline-flex items-center justify-center bg-primary-dark hover:bg-navy text-white rounded-full px-5 py-2.5 text-sm font-medium transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </section>
    )
  }

  return children ? <>{children}</> : <Outlet />
}

export default ProtectedRoute
