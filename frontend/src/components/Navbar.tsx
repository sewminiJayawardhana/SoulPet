
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  PawPrint,
  Heart,
  ClipboardList,
  UserRound,
  Menu,
  X,
} from 'lucide-react'

import { useFavorites } from '../hooks/useFavorites'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Browse Pets', path: '/pets' },
  { name: 'Find My Pet', path: '/find-my-pet' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'About', path: '/about' },
]

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { favoriteIds } = useFavorites()

  const location = useLocation()

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">

        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-primary
              flex items-center justify-center text-white">

              <PawPrint size={20} />

            </div>

            <span className="text-xl font-bold text-navy whitespace-nowrap">
              Soul <span className="text-primary">Pet</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-full text-sm
                  font-medium whitespace-nowrap
                  transition-colors duration-200 ${
                    isActive
                      ? 'bg-soft-blue text-primary-dark'
                      : 'text-muted hover:bg-soft-blue hover:text-primary-dark'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">

            {/* Favorites Button */}
            <NavLink
              to="/favorites"
              aria-label={`Favorites, ${favoriteIds.length} saved pets`}
              className={({ isActive }) =>
                `relative w-9 h-9 rounded-full
                border border-border flex items-center
                justify-center transition-colors ${
                  isActive
                    ? 'bg-soft-blue text-primary-dark'
                    : 'bg-white text-primary-dark hover:bg-soft-blue'
                }`
              }
            >
              <Heart size={18} />

              {/* Favorites Counter */}
              {favoriteIds.length > 0 && (
                <span className="absolute -top-1 -right-1
                  min-w-4 h-4 px-1 rounded-full
                  bg-primary text-white text-[10px]
                  flex items-center justify-center font-semibold">

                  {favoriteIds.length}

                </span>
              )}
            </NavLink>

            {/* Applications Button */}
            <Link
              to="/my-applications"
              className="hidden lg:inline-flex items-center
                gap-1.5 bg-soft-blue text-primary-dark
                rounded-full px-3.5 py-2 text-sm font-medium
                whitespace-nowrap hover:bg-primary/15 transition-colors"
            >
              <ClipboardList size={16} />
              My Applications
            </Link>

            {/* Sign In Button */}
            <Link
              to="/login"
              className="inline-flex items-center justify-center
                gap-1.5 bg-primary-dark text-white
                px-4 py-2 rounded-full font-medium
                text-sm whitespace-nowrap
                hover:bg-navy transition-colors"
            >
              <UserRound size={16} />
              Sign In
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={
              isMenuOpen ? 'Close menu' : 'Open menu'
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden shrink-0 p-2 rounded-lg
              text-navy hover:bg-soft-blue
              transition-colors"
          >
            {isMenuOpen ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t
            border-border px-4 py-4
            max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <div className="flex flex-col gap-2">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl font-medium
                  text-sm transition-colors ${
                    isActive
                      ? 'bg-soft-blue text-primary-dark'
                      : 'text-muted hover:bg-soft-blue hover:text-primary-dark'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="border-t border-border my-2" />

            {/* Mobile Favorites */}
            <NavLink
              to="/favorites"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3
                rounded-xl text-sm font-medium
                transition-colors ${
                  isActive
                    ? 'bg-soft-blue text-primary-dark'
                    : 'text-muted hover:bg-soft-blue'
                }`
              }
            >
              <Heart size={20} className="text-primary" />

              <span>My Favorites</span>

              {favoriteIds.length > 0 && (
                <span className="ml-auto min-w-6 h-6
                  px-2 rounded-full bg-primary
                  text-white text-xs flex items-center
                  justify-center">

                  {favoriteIds.length}

                </span>
              )}
            </NavLink>

        {/* Mobile Applications */}   
          <NavLink
            to="/my-applications"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3
              rounded-xl text-sm font-medium
              transition-colors ${
                isActive
                  ? 'bg-soft-blue text-primary-dark'
                  : 'text-muted hover:bg-soft-blue'
              }`
            }
          >
            <ClipboardList size={20} className="text-primary" />

            <span>My Applications</span>
          </NavLink>


            {/* Mobile Sign In */}
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center
                gap-2 bg-primary-dark text-white
                px-5 py-3 rounded-full font-medium
                mt-3 hover:bg-navy transition-colors"
            >
              <UserRound size={19} />
              Sign In
            </Link>

          </div>
        </nav>
      )}

    </header>
  )
}

export default Navbar
