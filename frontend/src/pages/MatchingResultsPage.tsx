
import { Link, useLocation } from 'react-router-dom'

import {
  Sparkles,
  SlidersHorizontal,
  SearchX,
  ArrowLeft,
  Info,
} from 'lucide-react'

import MatchCard from '../components/matching/MatchCard'
import MatchingStepper from '../components/matching/MatchingStepper'

import { matchPets } from '../utils/matchPets'
import type { MatchingProfile } from '../types/matching'
import { usePets } from '../context/PetContext' // NEW

const MatchingResultsPage = () => {
  const location = useLocation()

  const { pets, loading } = usePets() // Get pets from backend via shared context

  const profile =
    location.state?.profile as MatchingProfile | undefined

  if (!profile) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">

        <Sparkles size={50} className="text-primary mb-5" />

        <h1 className="text-3xl font-bold text-navy mb-4">
          Let's Find Your Soul Pet
        </h1>

        <p className="text-muted mb-6">
          Complete the questionnaire to receive
          personalized pet recommendations.
        </p>

        <Link
          to="/find-my-pet"
          className="bg-primary-dark text-white rounded-full px-6 py-3"
        >
          Start Questionnaire
        </Link>

      </section>
    )
  }

  if (loading) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <Sparkles size={40} className="text-primary mb-4 animate-pulse" />
        <p className="text-muted text-sm">Finding your best matches...</p>
      </section>
    )
  }

  // Match against pets from PostgreSQL via PetContext
  const results = matchPets(pets, profile)

  return (
    <section className="min-h-screen bg-page-bg py-12">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

        <MatchingStepper currentStep={3} />

        {/* Page Header */}
        <div className="text-center mb-10">

          <div className="w-16 h-16 bg-soft-blue rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Sparkles size={32} className="text-primary" />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-navy mb-4">
            Meet Your Soul Pet Matches
          </h1>

          <p className="text-muted">
            Discover companions that may fit your lifestyle
            and preferences.
          </p>

        </div>

        {/* Result Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

          <div>
            <h2 className="text-xl font-bold text-navy">
              Your Recommended Pets
            </h2>

            <p className="text-muted text-sm mt-1">
              {results.length} potential matches found
            </p>
          </div>

          <Link
            to="/find-my-pet"
            state={{ profile }}
            className="inline-flex items-center justify-center gap-2 bg-white border border-border text-primary-dark rounded-full px-5 py-3"
          >
            <SlidersHorizontal size={18} />
            Edit Preferences
          </Link>

        </div>

        {/* Matching Notice */}
        <div className="flex items-start gap-3 bg-soft-blue rounded-2xl p-4 mb-7 text-sm text-primary-dark">

          <Info size={20} className="shrink-0" />

          <p>
            These recommendations use a preliminary
            rule-based matching system. Confirm each pet's
            suitability and care requirements with the shelter
            before adopting.
          </p>

        </div>

        {/* Results */}
        {results.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

            {results.map((result) => (
              <MatchCard
                key={result.pet.id}
                result={result}
              />
            ))}

          </div>

        ) : (

          <div className="bg-white border border-border rounded-3xl py-16 px-6 text-center">

            <SearchX
              size={50}
              className="text-primary mx-auto mb-5"
            />

            <h2 className="text-2xl font-bold text-navy mb-3">
              No Suitable Matches Found
            </h2>

            <p className="text-muted mb-6">
              Try adjusting your pet preferences or
              explore other available pets.
            </p>

            <Link
              to="/find-my-pet"
              state={{ profile }}
              className="inline-flex bg-primary-dark text-white rounded-full px-6 py-3"
            >
              Edit Preferences
            </Link>

          </div>

        )}

        <div className="text-center mt-10">

          <Link
            to="/pets"
            className="inline-flex items-center gap-2 text-primary-dark font-medium"
          >
            <ArrowLeft size={18} />
            Browse All Pets
          </Link>

        </div>

      </div>

    </section>
  )
}

export default MatchingResultsPage
