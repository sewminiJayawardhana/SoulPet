
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import type { Pet } from '../types/pet'
import { pets as initialPets } from '../data/pets'

// Context data structure
interface PetContextType {
  pets: Pet[]
  addPet: (pet: Omit<Pet, 'id' | 'createdAt'>) => void
}

// Create Context
const PetContext = createContext<PetContextType | undefined>(
  undefined
)

// Provider Props
interface PetProviderProps {
  children: ReactNode
}

// Pet Provider
export const PetProvider = ({ children }: PetProviderProps) => {

  // Load pets from localStorage or use initial static data
  const [pets, setPets] = useState<Pet[]>(() => {
    try {
      const savedPets = localStorage.getItem('soul-pet-pets')

      if (savedPets !== null) {
        const parsedPets = JSON.parse(savedPets)

        if (Array.isArray(parsedPets)) {
          return parsedPets
        }
      }
    } catch (error) {
      console.error('Error loading pets:', error)
    }

    return initialPets
  })

  // Save pets whenever the data changes
  useEffect(() => {
    localStorage.setItem('soul-pet-pets', JSON.stringify(pets))
  }, [pets])

  // Add a new pet
  const addPet = (newPet: Omit<Pet, 'id' | 'createdAt'>) => {

    const petWithDetails: Pet = {
      ...newPet,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
    }

    setPets((previousPets) => [
      petWithDetails,
      ...previousPets,
    ])
  }

  return (
    <PetContext.Provider value={{ pets, addPet }}>
      {children}
    </PetContext.Provider>
  )
}

// Custom Hook
export const usePets = () => {
  const context = useContext(PetContext)

  if (!context) {
    throw new Error(
      'usePets must be used inside PetProvider'
    )
  }

  return context
}
