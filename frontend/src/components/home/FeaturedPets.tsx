
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PetCard from '../pets/PetCard'
import { usePets } from '../../context/PetContext' // UPDATED

const FeaturedPets = () => {
  const { pets } = usePets() // NEW

  const featuredPets = pets
    .filter((pet) => pet.status === 'Available')
    .slice(0, 3)

  return (
    <section className="bg-white py-16 lg:py-20">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">

          <div>
            <span className="text-primary-dark text-sm font-semibold uppercase tracking-wider">
              Waiting for a Forever Home
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-3">
              Meet Our Featured Pets
            </h2>

            <p className="text-muted">
              Discover adorable companions ready to meet you.
            </p>
          </div>

          <Link
            to="/pets"
            className="inline-flex items-center gap-2 text-primary-dark font-semibold hover:text-navy"
          >
            View All Pets
            <ArrowRight size={20} />
          </Link>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {featuredPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}

        </div>

        {/* NEW: Display message when no pets are available */}
        {featuredPets.length === 0 && (
          <p className="text-center text-muted py-10">
            No featured pets are available at the moment.
          </p>
        )}

      </div>

    </section>
  )
}

export default FeaturedPets
