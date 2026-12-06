
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  PawPrint,
  Heart,
  UserRound,
  Menu,
  X,
} from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Browse Pets', path: '/pets' },
  { name: 'Find My Pet', path: '/find-my-pet' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'About', path: '/about' },
]

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-6">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">

          <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center">
            <PawPrint size={25} className="text-white" />
          </div>

          <span className="font-heading font-bold text-2xl text-navy">
            Soul<span className="text-primary"> Pet</span>
          </span>

        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-soft-blue text-primary-dark'
                    : 'text-muted hover:bg-page-bg hover:text-primary-dark'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

        </nav>

        {/* Desktop Actions */}
        <div className="hidden xl:flex items-center gap-3">

          <Link
            to="/favorites"
            aria-label="Favorite pets"
            className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-soft-blue transition-colors"
          >
            <Heart size={20} className="text-primary-dark" />
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-2 bg-primary-dark text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-navy transition-colors"
          >
            <UserRound size={18} />
            Sign In
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="xl:hidden p-2 rounded-lg text-navy hover:bg-soft-blue"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="xl:hidden bg-white border-t border-border px-6 py-4 flex flex-col gap-2">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl font-medium ${
                  isActive
                    ? 'bg-soft-blue text-primary-dark'
                    : 'text-muted hover:bg-page-bg'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/favorites"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2 px-4 py-3 text-navy"
          >
            <Heart size={19} />
            Favorites
          </Link>

          <Link
            to="/login"
            onClick={() => setIsMenuOpen(false)}
            className="bg-primary-dark text-white text-center py-3 rounded-full"
          >
            Sign In
          </Link>

        </nav>
      )}

    </header>
  )
}

export default Navbar
