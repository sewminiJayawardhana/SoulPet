
import { Link } from 'react-router-dom'
import {
  PawPrint,
  Heart,
  MapPin,
} from 'lucide-react'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Browse Pets', path: '/pets' },
  { name: 'Find My Pet', path: '/find-my-pet' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'About Us', path: '/about' },
]

const Footer = () => {
  return (
    <footer className="bg-soft-blue/40 border-t border-border">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">

              <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center">
                <PawPrint size={25} className="text-white" />
              </div>

              <span className="text-2xl font-heading font-bold text-navy">
                Soul<span className="text-primary"> Pet</span>
              </span>

            </Link>

            <p className="text-muted leading-relaxed text-sm">
              Connecting loving dogs and cats with their
              forever homes through intelligent pet matching.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-navy mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted hover:text-primary-dark"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Adoption */}
          <div>
            <h3 className="font-semibold text-navy mb-5">
              Adoption
            </h3>

            <ul className="space-y-3 text-sm text-muted">
              <li>
                <Link to="/pets?species=dog" className="hover:text-primary-dark">
                  Adopt a Dog
                </Link>
              </li>

              <li>
                <Link to="/pets?species=cat" className="hover:text-primary-dark">
                  Adopt a Cat
                </Link>
              </li>

              <li>
                <Link to="/register" className="hover:text-primary-dark">
                  Join as a Shelter
                </Link>
              </li>

              <li>
                <Link to="/how-it-works" className="hover:text-primary-dark">
                  Adoption Process
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-navy mb-5">
              About Soul Pet
            </h3>

            <div className="flex items-center gap-3 text-sm text-muted">
              <MapPin size={18} className="text-primary" />
              Sri Lanka
            </div>

            <div className="mt-5 flex items-center gap-2 text-primary-dark text-sm">
              <Heart size={18} />
              Adopt, don't shop.
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">

          <p>
            © {new Date().getFullYear()} Soul Pet.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Made with
            <Heart size={15} className="text-primary" />
            for every little paw.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
