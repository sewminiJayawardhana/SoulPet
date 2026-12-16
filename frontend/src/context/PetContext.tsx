import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import { apiClient } from '../api/client'
import { useToast } from './ToastContext'
import { getErrorMessage } from '../utils/getErrorMessage'
import type { Pet } from '../types/pet'

interface BackendPet {
  id: string
  name: string
  species: 'dog' | 'cat'
  breed: string
  age: number
  ageMonths?: number | null
  gender: 'male' | 'female'
  size: 'small' | 'medium' | 'large'
  description: string
  location: string
  imageUrl?: string | null
  healthStatus?: string | null
  vaccinated: boolean
  neutered?: boolean
  houseTrained?: boolean
  apartmentFriendly?: boolean
  goodWithChildren?: boolean | null
  goodWithDogs?: boolean | null
  goodWithCats?: boolean | null
  energyLevel?: 'low' | 'medium' | 'high'
  careLevel?: 'low' | 'medium' | 'high'
  experienceRequired?: 'beginner' | 'experienced'
  shelterName?: string | null
  adoptionStatus: 'available' | 'pending' | 'adopted'
  ownerId?: string
  createdAt: string
}

interface PetsApiResponse {
  data: BackendPet[]
  total: number
  page: number
  limit: number
  totalPages: number
}

const capitalize = <T extends string>(value: string): T =>
  (value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()) as T

const mapBackendPet = (pet: BackendPet): Pet => ({
  id: pet.id,
  name: pet.name,
  species: pet.species,
  breed: pet.breed,
  ageMonths: pet.ageMonths ?? pet.age * 12,
  gender: capitalize<'Male' | 'Female'>(pet.gender),
  size: capitalize<'Small' | 'Medium' | 'Large'>(pet.size),
  energyLevel: capitalize<'Low' | 'Medium' | 'High'>(pet.energyLevel ?? 'medium'),
  location: pet.location,
  image: pet.imageUrl ?? '',
  description: pet.description,
  vaccinated: pet.vaccinated,
  neutered: pet.neutered ?? false,
  houseTrained: pet.houseTrained ?? false,
  apartmentFriendly: pet.apartmentFriendly ?? false,
  goodWithChildren: pet.goodWithChildren ?? null,
  goodWithDogs: pet.goodWithDogs ?? null,
  goodWithCats: pet.goodWithCats ?? null,
  careLevel: capitalize<'Low' | 'Medium' | 'High'>(pet.careLevel ?? 'medium'),
  experienceRequired: capitalize<'Beginner' | 'Experienced'>(
    pet.experienceRequired ?? 'beginner'
  ),
  shelterName: pet.shelterName ?? 'Soul Pet Shelter',
  status: capitalize<'Available' | 'Pending' | 'Adopted'>(pet.adoptionStatus),
  createdAt: pet.createdAt,
})

const isValidImageUrl = (value?: string): value is string =>
  Boolean(value && (/^https?:\/\//.test(value) || value.startsWith('data:image/')))

const mapFrontendPetToCreatePayload = (pet: Omit<Pet, 'id' | 'createdAt'>) => {
  const payload: Record<string, unknown> = {
    name: pet.name,
    species: pet.species,
    breed: pet.breed,
    age: Math.min(30, Math.max(0, Math.floor(pet.ageMonths / 12))),
    ageMonths: Math.min(360, Math.max(0, Math.round(pet.ageMonths))),
    gender: pet.gender.toLowerCase(),
    size: pet.size.toLowerCase(),
    description: pet.description,
    location: pet.location,
    vaccinated: pet.vaccinated,
    neutered: pet.neutered,
    houseTrained: pet.houseTrained,
    apartmentFriendly: pet.apartmentFriendly,
    goodWithChildren: pet.goodWithChildren,
    goodWithDogs: pet.goodWithDogs,
    goodWithCats: pet.goodWithCats,
    energyLevel: pet.energyLevel.toLowerCase(),
    careLevel: pet.careLevel.toLowerCase(),
    experienceRequired: pet.experienceRequired.toLowerCase(),
    shelterName: pet.shelterName || undefined,
  }

  if (isValidImageUrl(pet.image)) {
    payload.imageUrl = pet.image
  }

  return payload
}

const mapFrontendUpdatesToPayload = (
  updates: Partial<Omit<Pet, 'id' | 'createdAt'>>
) => {
  const payload: Record<string, unknown> = {}

  if (updates.name !== undefined) payload.name = updates.name
  if (updates.species !== undefined) payload.species = updates.species
  if (updates.breed !== undefined) payload.breed = updates.breed
  if (updates.ageMonths !== undefined) {
    payload.age = Math.min(30, Math.max(0, Math.floor(updates.ageMonths / 12)))
    payload.ageMonths = Math.min(360, Math.max(0, Math.round(updates.ageMonths)))
  }
  if (updates.gender !== undefined) payload.gender = updates.gender.toLowerCase()
  if (updates.size !== undefined) payload.size = updates.size.toLowerCase()
  if (updates.description !== undefined) payload.description = updates.description
  if (updates.location !== undefined) payload.location = updates.location
  if (updates.vaccinated !== undefined) payload.vaccinated = updates.vaccinated
  if (updates.neutered !== undefined) payload.neutered = updates.neutered
  if (updates.houseTrained !== undefined) payload.houseTrained = updates.houseTrained
  if (updates.apartmentFriendly !== undefined) {
    payload.apartmentFriendly = updates.apartmentFriendly
  }
  if (updates.goodWithChildren !== undefined) {
    payload.goodWithChildren = updates.goodWithChildren
  }
  if (updates.goodWithDogs !== undefined) payload.goodWithDogs = updates.goodWithDogs
  if (updates.goodWithCats !== undefined) payload.goodWithCats = updates.goodWithCats
  if (updates.energyLevel !== undefined) {
    payload.energyLevel = updates.energyLevel.toLowerCase()
  }
  if (updates.careLevel !== undefined) {
    payload.careLevel = updates.careLevel.toLowerCase()
  }
  if (updates.experienceRequired !== undefined) {
    payload.experienceRequired = updates.experienceRequired.toLowerCase()
  }
  if (updates.shelterName !== undefined) {
    payload.shelterName = updates.shelterName || undefined
  }
  if (updates.status !== undefined) {
    payload.adoptionStatus = updates.status.toLowerCase()
  }
  if (isValidImageUrl(updates.image)) {
    payload.imageUrl = updates.image
  }

  return payload
}

// Context data structure
interface PetContextType {
  pets: Pet[]
  loading: boolean
  error: string | null
  refreshPets: () => Promise<void>
  addPet: (pet: Omit<Pet, 'id' | 'createdAt'>) => Promise<Pet>
  updatePet: (
    id: string,
    updates: Partial<Omit<Pet, 'id' | 'createdAt'>>
  ) => Promise<Pet>
  deletePet: (id: string) => Promise<void>
}

const PetContext = createContext<PetContextType | undefined>(undefined)

interface PetProviderProps {
  children: ReactNode
}

export const PetProvider = ({ children }: PetProviderProps) => {
  const toast = useToast()
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const refreshPets = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const { data } = await apiClient.get<PetsApiResponse | BackendPet[]>(
        '/pets',
        { params: { page: 1, limit: 50 } }
      )
      const list = Array.isArray(data) ? data : data.data
      setPets(list.map(mapBackendPet))
    } catch (err) {
      const msg = getErrorMessage(err, 'Failed to load pets from server.')
      setError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    void refreshPets()
  }, [refreshPets])

  const addPet = async (newPet: Omit<Pet, 'id' | 'createdAt'>): Promise<Pet> => {
    const { data } = await apiClient.post<BackendPet>(
      '/pets',
      mapFrontendPetToCreatePayload(newPet)
    )
    const createdPet = mapBackendPet(data)
    setPets((previousPets) => [createdPet, ...previousPets])
    return createdPet
  }

  const updatePet = async (
    id: string,
    updates: Partial<Omit<Pet, 'id' | 'createdAt'>>
  ): Promise<Pet> => {
    const { data } = await apiClient.patch<BackendPet>(
      `/pets/${id}`,
      mapFrontendUpdatesToPayload(updates)
    )
    const updatedPet = mapBackendPet(data)
    setPets((previousPets) =>
      previousPets.map((pet) => (pet.id === id ? updatedPet : pet))
    )
    return updatedPet
  }

  const deletePet = async (id: string): Promise<void> => {
    await apiClient.delete(`/pets/${id}`)
    setPets((previousPets) => previousPets.filter((pet) => pet.id !== id))
  }

  return (
    <PetContext.Provider
      value={{
        pets,
        loading,
        error,
        refreshPets,
        addPet,
        updatePet,
        deletePet,
      }}
    >
      {children}
    </PetContext.Provider>
  )
}

export const usePets = () => {
  const context = useContext(PetContext)

  if (!context) {
    throw new Error('usePets must be used inside PetProvider')
  }

  return context
}
