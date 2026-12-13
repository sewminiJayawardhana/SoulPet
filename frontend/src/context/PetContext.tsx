import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import { apiClient } from '../api/client'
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

  if (pet.image && /^https?:\/\//.test(pet.image)) {
    payload.imageUrl = pet.image
  }

  return payload
}

// Context data structure
interface PetContextType {
  pets: Pet[]
  loading: boolean
  error: string | null
  refreshPets: () => Promise<void>
  addPet: (pet: Omit<Pet, 'id' | 'createdAt'>) => void
}

const PetContext = createContext<PetContextType | undefined>(undefined)

interface PetProviderProps {
  children: ReactNode
}

export const PetProvider = ({ children }: PetProviderProps) => {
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
      console.error('Error loading pets:', err)
      setError('Failed to load pets from server.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refreshPets()
  }, [refreshPets])

  const addPet = (newPet: Omit<Pet, 'id' | 'createdAt'>) => {
    void apiClient
      .post<BackendPet>('/pets', mapFrontendPetToCreatePayload(newPet))
      .then(({ data }) => {
        setPets((previousPets) => [mapBackendPet(data), ...previousPets])
      })
      .catch((err) => {
        console.error('Error adding pet:', err)
        setError('Failed to add pet.')
      })
  }

  return (
    <PetContext.Provider value={{ pets, loading, error, refreshPets, addPet }}>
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
