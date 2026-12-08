
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  ArrowLeft,
  Heart,
  CalendarDays,
  Ruler,
  Zap,
  MapPin,
  PawPrint,
  HeartPulse,
  CheckCircle2,
  XCircle,
  CircleHelp,
  House,
  UserRound,
} from 'lucide-react'

// UPDATED: Removed static pets import.
// import { pets } from '../data/pets'

// NEW: Import shared PetContext hook.
import { usePets } from '../context/PetContext'

import { formatAge } from '../utils/formatAge'
import { useFavorites } from '../hooks/useFavorites'
import { useAdoption } from '../hooks/useAdoption'

const PetDetailsPage = () => {

  const { id } = useParams<{ id: string }>()

  // NEW: Get pets from shared context.
  const { pets } = usePets()

  const { isFavorite, toggleFavorite } = useFavorites()

  const [showAdoptionNotice, setShowAdoptionNotice] =
    useState(false)

  const { hasApplied } = useAdoption()

  // UPDATED: Find the selected pet from shared context.
  const pet = pets.find((item) => item.id === id)

  // Pet Not Found
  if (!pet) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">

        <PawPrint size={55} className="text-primary mb-5" />

        <h1 className="text-3xl font-bold text-navy mb-3">
          Pet Not Found
        </h1>

        <p className="text-muted mb-6">
          This pet may no longer be available.
        </p>

        <Link
          to="/pets"
          className="bg-primary-dark text-white px-6 py-3 rounded-full"
        >
          Browse Pets
        </Link>

      </div>
    )
  }

  const favorite = isFavorite(pet.id)

  const attributes = [
    {
      label: 'Age',
      value: formatAge(pet.ageMonths),
      icon: CalendarDays,
    },
    {
      label: 'Size',
      value: pet.size,
      icon: Ruler,
    },
    {
      label: 'Energy Level',
      value: pet.energyLevel,
      icon: Zap,
    },
    {
      label: 'Care Level',
      value: pet.careLevel,
      icon: HeartPulse,
    },
  ]

  const healthDetails = [
    { label: 'Vaccinated', value: pet.vaccinated },
    { label: 'Neutered / Spayed', value: pet.neutered },
    { label: 'House Trained', value: pet.houseTrained },
  ]

  const compatibility = [
    {
      label: 'Good with Children',
      value: pet.goodWithChildren,
    },
    {
      label: 'Good with Dogs',
      value: pet.goodWithDogs,
    },
    {
      label: 'Good with Cats',
      value: pet.goodWithCats,
    },
    {
      label: 'Apartment Friendly',
      value: pet.apartmentFriendly,
    },
  ]

  return (
    <section className="bg-page-bg min-h-screen">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">

        {/* Back Navigation */}
        <Link
          to="/pets"
          className="inline-flex items-center gap-2 text-primary-dark font-medium mb-8 hover:text-navy"
        >
          <ArrowLeft size={20} />
          Back to Browse Pets
        </Link>

        <Link
          to={
            hasApplied(String(pet.id))
              ? '/my-applications'
              : `/adopt/${pet.id}`
          }
          className="w-full flex items-center justify-center
            gap-3 bg-primary-dark hover:bg-primary
            text-white rounded-full py-4
            font-medium transition-colors"
        >
          <Heart size={20} />

          {hasApplied(String(pet.id))
            ? 'View My Application'
            : 'Apply to Adopt'}
        </Link>

        {/* Main Pet Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">

          {/* Pet Image */}
          <div className="relative">

            <img
              src={pet.image}
              alt={`${pet.name} - ${pet.breed}`}
              className="w-full h-[350px] lg:h-[540px] object-cover rounded-3xl"
            />

            <span className="absolute bottom-5 left-5 bg-white text-primary-dark px-5 py-2 rounded-full font-medium">
              {pet.species === 'dog' ? 'Dog' : 'Cat'}
            </span>

          </div>

          {/* Pet Details */}
          <div className="bg-white rounded-3xl border border-border p-6 md:p-8">

            <div className="flex items-center justify-between gap-3 mb-5">

              <span className="bg-soft-blue text-primary-dark px-4 py-2 rounded-full text-sm font-medium">
                {pet.status === 'Available'
                  ? 'Available for Adoption'
                  : pet.status}
              </span>

              <button
                type="button"
                onClick={() => toggleFavorite(pet.id)}
                aria-label={
                  favorite
                    ? 'Remove from favorites'
                    : 'Add to favorites'
                }
                aria-pressed={favorite}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-soft-blue"
              >
                <Heart
                  size={23}
                  className={
                    favorite
                      ? 'fill-primary text-primary'
                      : 'text-primary-dark'
                  }
                />
              </button>

            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-3">
              Meet {pet.name}
            </h1>

            <p className="text-muted text-lg mb-4">
              {pet.breed} · {pet.gender}
            </p>

            <div className="flex items-center gap-2 text-muted mb-7">
              <MapPin size={19} className="text-primary" />
              {pet.location}, Sri Lanka
            </div>

            {/* Attribute Cards */}
            <div className="grid grid-cols-2 gap-4 mb-7">

              {attributes.map((attribute) => {
                const Icon = attribute.icon

                return (
                  <div
                    key={attribute.label}
                    className="bg-page-bg border border-border rounded-2xl p-4"
                  >
                    <Icon
                      size={23}
                      className="text-primary mb-3"
                    />

                    <p className="text-muted text-sm mb-1">
                      {attribute.label}
                    </p>

                    <p className="font-semibold text-navy">
                      {attribute.value}
                    </p>
                  </div>
                )
              })}

            </div>

            <div className="flex items-center gap-2 text-sm text-muted mb-6">
              <UserRound size={19} className="text-primary" />
              Pet care experience: {pet.experienceRequired}
            </div>

            {/* Adoption Button */}
            <button
              type="button"
              disabled={pet.status !== 'Available'}
              onClick={() => setShowAdoptionNotice(true)}
              className="w-full flex items-center justify-center gap-3 bg-primary-dark hover:bg-navy disabled:opacity-50 text-white rounded-full py-4 font-medium transition-colors"
            >
              <PawPrint size={22} />
              Apply for Adoption
            </button>

            {showAdoptionNotice && (
              <p
                role="status"
                className="mt-4 bg-soft-blue rounded-xl p-4 text-sm text-primary-dark"
              >
                Adoption applications will be available
                after the adoption module is implemented.
              </p>
            )}

          </div>

        </div>

        {/* About Pet */}
        <div className="bg-white border border-border rounded-3xl p-7 mb-6">

          <h2 className="text-2xl font-bold text-navy mb-4">
            About {pet.name}
          </h2>

          <p className="text-muted leading-relaxed">
            {pet.description}
          </p>

        </div>

        {/* Health and Compatibility */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          <div className="bg-white border border-border rounded-3xl p-7">

            <h2 className="text-xl font-bold text-navy mb-6">
              Health & Care
            </h2>

            <div className="space-y-4">

              {healthDetails.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3"
                >
                  {item.value ? (
                    <CheckCircle2
                      size={21}
                      className="text-primary"
                    />
                  ) : (
                    <XCircle
                      size={21}
                      className="text-muted"
                    />
                  )}

                  <span className="text-navy text-sm">
                    {item.label}
                  </span>

                  <span className="ml-auto text-muted text-sm">
                    {item.value ? 'Yes' : 'No'}
                  </span>
                </div>
              ))}

            </div>

          </div>

          <div className="bg-white border border-border rounded-3xl p-7">

            <h2 className="text-xl font-bold text-navy mb-6">
              Compatibility
            </h2>

            <div className="space-y-4">

              {compatibility.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3"
                >
                  {item.value === null ? (
                    <CircleHelp
                      size={21}
                      className="text-muted"
                    />
                  ) : item.value ? (
                    <CheckCircle2
                      size={21}
                      className="text-primary"
                    />
                  ) : (
                    <XCircle
                      size={21}
                      className="text-muted"
                    />
                  )}

                  <span className="text-navy text-sm">
                    {item.label}
                  </span>

                  <span className="ml-auto text-muted text-sm">
                    {item.value === null
                      ? 'Unknown'
                      : item.value
                        ? 'Yes'
                        : 'No'}
                  </span>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Shelter Information */}
        <div className="bg-soft-blue/60 border border-border rounded-3xl p-7">

          <div className="flex items-center gap-4">

            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
              <House size={30} className="text-primary" />
            </div>

            <div>
              <p className="text-muted text-sm mb-1">
                Shelter Information
              </p>

              <h3 className="text-xl font-bold text-navy">
                {pet.shelterName}
              </h3>

              <p className="text-muted text-sm mt-1">
                {pet.location}, Sri Lanka
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default PetDetailsPage
