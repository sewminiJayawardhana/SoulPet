
import { Link } from 'react-router-dom'
import {
  PawPrint,
  Sparkles,
  ArrowRight,
  Search,
  Heart,
  ShieldCheck,
} from 'lucide-react'

const HeroSection = () => {
  return (
    <section className="bg-page-bg">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 lg:py-14">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Hero Content */}
          <div>

            <div className="inline-flex items-center gap-1.5 bg-soft-blue text-primary-dark rounded-full px-3 py-1.5 text-xs font-medium mb-5">
              <PawPrint size={14} />
              Pet Adoption & Smart Matching
            </div>

            <h1 className="font-heading text-4xl md:text-5xl xl:text-6xl font-bold leading-tight tracking-tight text-navy mb-6">

              Find the Perfect
              <span className="block text-primary">
                Pet Companion
              </span>

            </h1>

            <p className="text-muted text-base md:text-lg leading-relaxed max-w-xl mb-8">

              Discover adoptable dogs and cats and get
              personalized recommendations based on your
              lifestyle, home environment, and care preferences.

            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">

              <Link
                to="/find-my-pet"
                className="inline-flex items-center justify-center gap-2 bg-primary-dark hover:bg-navy text-white rounded-full px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <Sparkles size={16} />
                Find Your Match
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/pets"
                className="inline-flex items-center justify-center gap-2 bg-white border border-border hover:border-primary text-navy rounded-full px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <Search size={16} />
                Explore Pets
              </Link>

            </div>

            {/* Platform Features */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-sm text-navy">

              <div className="flex items-center gap-2">
                <Heart size={21} className="text-primary" />
                Adopt, Don't Shop
              </div>

              <div className="flex items-center gap-2">
                <Sparkles size={21} className="text-primary" />
                Lifestyle Matching
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck size={21} className="text-primary" />
                Responsible Adoption
              </div>

            </div>

          </div>

          {/* Hero Image */}
          <div className="relative">

            <div className="bg-soft-blue p-3 md:p-4 rounded-[32px] shadow-sm">

              <img
                src="/images/hero-pets.jpg"
                alt="A loving dog and cat resting together"
                className="w-full h-[320px] md:h-[440px] lg:h-[500px] object-cover rounded-[24px]"
              />

            </div>

            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl shadow-md p-4 flex items-center gap-3">

              <div className="w-11 h-11 bg-soft-blue rounded-xl flex items-center justify-center">
                <Heart size={23} className="text-primary" />
              </div>

              <div>
                <p className="font-semibold text-navy text-sm">
                  Every pet deserves love
                </p>

                <p className="text-xs text-muted">
                  Give them a forever home.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default HeroSection
