
import { Link } from 'react-router-dom'
import {
  Heart,
  CalendarDays,
  Ruler,
  MapPin,
  Zap,
  PawPrint,
} from 'lucide-react'

import type { Pet } from '../../types/pet'
import { formatAge } from '../../utils/formatAge'
import { useFavorites } from '../../hooks/useFavorites'

interface PetCardProps {
  pet: Pet
}

const PetCard = ({ pet }: PetCardProps) => {
  const { isFavorite, toggleFavorite } = useFavorites()

  const favorite = isFavorite(pet.id)

  return (
    <article className="group flex flex-col h-full bg-white border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">

      {/* Pet Image */}
      <div className="relative h-64 overflow-hidden">

        <img
          src={pet.image}
          alt={`${pet.name} - ${pet.breed}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => toggleFavorite(pet.id)}
          aria-label={
            favorite ? 'Remove from favorites' : 'Add to favorites'
          }
          aria-pressed={favorite}
          className="absolute top-4 right-4 w-11 h-11 bg-white/95 rounded-full flex items-center justify-center shadow-sm hover:bg-soft-blue transition-colors"
        >
          <Heart
            size={21}
            className={
              favorite
                ? 'fill-primary text-primary'
                : 'text-navy'
            }
          />
        </button>

        {/* Species Badge */}
        <span className="absolute bottom-4 left-4 bg-soft-blue text-primary-dark px-4 py-1.5 rounded-full text-sm font-medium">
          {pet.species === 'dog' ? 'Dog' : 'Cat'}
        </span>

      </div>

      {/* Pet Information */}
      <div className="p-5 flex flex-col flex-1">

        <h3 className="text-xl font-heading font-bold text-navy mb-1">
          {pet.name}
        </h3>

        <p className="text-muted text-sm mb-5">
          {pet.species === 'dog' ? 'Dog' : 'Cat'}
          {' · '}
          {pet.breed}
        </p>

        {/* Pet Attributes */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-3 text-sm text-muted mb-5">

          <div className="flex items-center gap-2">
            <CalendarDays size={17} className="text-primary shrink-0" />
            {formatAge(pet.ageMonths)}
          </div>

          <div className="flex items-center gap-2">
            <Ruler size={17} className="text-primary shrink-0" />
            {pet.size}
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={17} className="text-primary shrink-0" />
            {pet.location}
          </div>

          <div className="flex items-center gap-2">
            <Zap size={17} className="text-primary shrink-0" />
            {pet.energyLevel} Energy
          </div>

        </div>

        {/* Additional Tags */}
        <div className="flex flex-wrap gap-2 min-h-8 mb-5">

          {pet.apartmentFriendly && (
            <span className="bg-soft-blue text-primary-dark text-xs px-3 py-1 rounded-full">
              Apartment Friendly
            </span>
          )}

          {pet.vaccinated && (
            <span className="bg-page-bg text-primary-dark text-xs px-3 py-1 rounded-full">
              Vaccinated
            </span>
          )}

        </div>

        {/* View Details Button */}
        <Link
          to={`/pets/${pet.id}`}
          className="mt-auto flex items-center justify-center gap-2 bg-soft-blue hover:bg-primary-dark hover:text-white text-primary-dark font-medium rounded-full py-3 transition-colors"
        >
          <PawPrint size={19} />
          View & Adopt
        </Link>

      </div>

    </article>
  )
}

export default PetCard
