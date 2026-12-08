
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search,
  SearchX,
  SlidersHorizontal,
} from 'lucide-react'

import PetCard from '../components/pets/PetCard'
import PetFiltersSidebar from '../components/pets/PetFiltersSidebar'

// UPDATED: Remove static pets import.
// import { pets } from '../data/pets'

// NEW: Import shared PetContext hook.
import { usePets } from '../context/PetContext'

import { defaultFilters } from '../types/filters'
import type { PetFilters } from '../types/filters'

const BrowsePetsPage = () => {

  // NEW: Get all pets from shared PetContext.
  const { pets } = usePets()

  const [searchParams, setSearchParams] = useSearchParams()

  const speciesParam = searchParams.get('species')

  const species =
    speciesParam === 'dog' || speciesParam === 'cat'
      ? speciesParam
      : 'all'

  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)

  const [localFilters, setLocalFilters] =
    useState<PetFilters>(defaultFilters)

  const filters: PetFilters = {
    ...localFilters,
    species,
  }

  const handleFilterChange = (updatedFilters: PetFilters) => {
    setLocalFilters(updatedFilters)

    const params = new URLSearchParams(searchParams)

    if (updatedFilters.species === 'all') {
      params.delete('species')
    } else {
      params.set('species', updatedFilters.species)
    }

    setSearchParams(params, { replace: true })
  }

  // Search and Filter Logic
  const filteredPets = pets.filter((pet) => {
    const searchText = search.trim().toLowerCase()

    const matchesSearch =
      pet.name.toLowerCase().includes(searchText) ||
      pet.breed.toLowerCase().includes(searchText) ||
      pet.location.toLowerCase().includes(searchText)

    const matchesSpecies =
      filters.species === 'all' ||
      pet.species === filters.species

    const matchesSize =
      filters.size === 'all' ||
      pet.size === filters.size

    const matchesEnergy =
      filters.energyLevel === 'all' ||
      pet.energyLevel === filters.energyLevel

    const matchesAge =
      filters.ageGroup === 'all' ||
      (filters.ageGroup === 'young' && pet.ageMonths < 12) ||
      (filters.ageGroup === 'adult' &&
        pet.ageMonths >= 12 &&
        pet.ageMonths < 84) ||
      (filters.ageGroup === 'senior' && pet.ageMonths >= 84)

    const matchesApartment =
      !filters.apartmentFriendly ||
      pet.apartmentFriendly

    return (
      pet.status === 'Available' &&
      matchesSearch &&
      matchesSpecies &&
      matchesSize &&
      matchesEnergy &&
      matchesAge &&
      matchesApartment
    )
  })

  // Sorting Logic
  const sortedPets = [...filteredPets].sort((a, b) => {
    switch (sortBy) {
      case 'youngest':
        return a.ageMonths - b.ageMonths

      case 'oldest':
        return b.ageMonths - a.ageMonths

      case 'name':
        return a.name.localeCompare(b.name)

      default:
        return (
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
        )
    }
  })

  const resetFilters = () => {
    setLocalFilters(defaultFilters)
    setSearchParams({})
    setSearch('')
    setSortBy('newest')
  }

  return (
    <section className="min-h-screen bg-page-bg">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 lg:py-14">

        {/* Page Header */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8">

          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-navy mb-2">
              Browse Adoptable Pets
            </h1>

            <p className="text-muted">
              {sortedPets.length}{' '}
              {sortedPets.length === 1 ? 'pet' : 'pets'} available for adoption
            </p>
          </div>

          {/* Search and Sort */}
          <div className="flex flex-col sm:flex-row gap-3">

            <div className="relative">

              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="search"
                aria-label="Search pets"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search name, breed, city..."
                className="w-full sm:w-72 bg-white border border-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none focus:border-primary"
              />

            </div>

            <select
              aria-label="Sort pets"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
              className="bg-white border border-border rounded-xl px-4 py-3 text-sm text-navy outline-none focus:border-primary"
            >
              <option value="newest">Newest Listed</option>
              <option value="youngest">Youngest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name A-Z</option>
            </select>

          </div>

        </div>

        {/* Mobile Filter Toggle */}
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
          className="lg:hidden flex items-center gap-2 bg-white border border-border rounded-xl px-4 py-3 mb-5 text-navy"
        >
          <SlidersHorizontal size={19} />
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 items-start">

          {/* Sidebar */}
          <div
            className={`${
              showFilters ? 'block' : 'hidden'
            } lg:block`}
          >
            <PetFiltersSidebar
              filters={filters}
              onChange={handleFilterChange}
              onReset={resetFilters}
            />
          </div>

          {/* Pet Cards */}
          <div>

            {sortedPets.length > 0 ? (

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

                {sortedPets.map((pet) => (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                  />
                ))}

              </div>

            ) : (

              <div className="bg-white border border-border rounded-3xl py-20 px-6 text-center">

                <div className="w-20 h-20 bg-soft-blue rounded-full flex items-center justify-center mx-auto mb-5">
                  <SearchX size={35} className="text-primary" />
                </div>

                <h2 className="text-2xl font-bold text-navy mb-3">
                  No Pets Found
                </h2>

                <p className="text-muted mb-6">
                  Try changing your search or filter preferences.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-primary-dark text-white px-6 py-3 rounded-full hover:bg-navy"
                >
                  Reset Filters
                </button>

              </div>

            )}

          </div>

        </div>

      </div>

    </section>
  )
}

export default BrowsePetsPage
