
import { Link } from 'react-router-dom'
import {
  Heart,
  PawPrint,
  ArrowRight,
  Trash2,
} from 'lucide-react'

import PetCard from '../components/pets/PetCard'
import { useFavorites } from '../hooks/useFavorites'
import { usePets } from '../context/PetContext' // NEW

const FavoritesPage = () => {
  const { favoriteIds, removeFavorite } = useFavorites()
  const { pets } = usePets() // NEW

  // UPDATED: Get favorite pets from shared PetContext
  const favoritePets = pets.filter((pet) =>
    favoriteIds.includes(String(pet.id))
  )

  return (
    <section className="min-h-[70vh] bg-page-bg py-12">

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">

        {/* Page Header */}
        <div className="flex items-center gap-4 mb-8">

          <div className="w-14 h-14 shrink-0 bg-soft-blue
            rounded-2xl flex items-center justify-center">

            <Heart
              size={28}
              className="text-primary"
            />

          </div>

          <div>

            <h1 className="text-3xl md:text-4xl font-bold text-navy">
              My Favorites
            </h1>

            <p className="text-muted mt-2">
              Keep your favorite companions close to your heart.
            </p>

          </div>

        </div>

        {/* Saved Pets Count */}
        <div className="flex flex-wrap items-center
          justify-between gap-4 mb-7">

          <p className="text-muted">

            {favoritePets.length}{' '}

            {favoritePets.length === 1
              ? 'saved pet'
              : 'saved pets'}

          </p>

          <Link
            to="/pets"
            className="inline-flex items-center gap-2
              text-primary-dark font-medium"
          >
            Browse More Pets
            <ArrowRight size={18} />
          </Link>

        </div>

        {favoritePets.length > 0 ? (

          /* Favorite Pets Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2
            xl:grid-cols-3 gap-6 items-start">

            {favoritePets.map((pet) => (

              <div
                key={pet.id}
                className="bg-white border border-border
                  rounded-3xl overflow-hidden shadow-sm"
              >

                <PetCard pet={pet} />

                <div className="px-5 pb-5 pt-2">

                  <button
                    type="button"
                    onClick={() =>
                      removeFavorite(String(pet.id))
                    }
                    className="w-full flex items-center
                      justify-center gap-2 text-sm text-muted
                      hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                    Remove from favorites
                  </button>

                </div>

              </div>

            ))}

          </div>

        ) : (

          /* Empty State */
          <div className="bg-white border border-border
            rounded-3xl px-6 py-16 md:py-24 text-center">

            <div className="w-24 h-24 bg-soft-blue
              rounded-full flex items-center
              justify-center mx-auto mb-6">

              <Heart
                size={44}
                className="text-primary"
              />

            </div>

            <h2 className="text-2xl md:text-3xl
              font-bold text-navy mb-4">
              No Favorites Yet
            </h2>

            <p className="max-w-md mx-auto
              text-muted leading-relaxed mb-8">
              Save the pets you love and find them here
              whenever you are ready to meet your
              forever companion.
            </p>

            <Link
              to="/pets"
              className="inline-flex items-center
                justify-center gap-2 bg-primary-dark
                hover:bg-navy text-white rounded-full
                px-7 py-3.5 font-medium transition-colors"
            >
              <PawPrint size={20} />
              Browse Pets
              <ArrowRight size={18} />
            </Link>

          </div>

        )}

      </div>

    </section>
  )
}

export default FavoritesPage
