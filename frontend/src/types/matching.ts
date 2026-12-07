
import type { Pet } from './pet'

export interface Lifestyle {
  homeType: 'apartment' | 'house' | 'garden'
  experience: 'beginner' | 'experienced'
  hasChildren: boolean
  existingPets: 'none' | 'dogs' | 'cats' | 'both'
  dailyTime: 'under1' | '1-2' | '2-3' | '3+'
}

export interface PetPreferences {
  species: 'any' | 'dog' | 'cat'
  size: 'any' | 'Small' | 'Medium' | 'Large'
  ageGroup: 'any' | 'young' | 'adult' | 'senior'
  energyLevel: 'any' | 'Low' | 'Medium' | 'High'
  careLevel: 'any' | 'Low' | 'Medium' | 'High'
}

export interface MatchingProfile {
  lifestyle: Lifestyle
  preferences: PetPreferences
}

export interface MatchResult {
  pet: Pet
  score: number
  reasons: string[]
  concerns: string[]
}

export const defaultLifestyle: Lifestyle = {
  homeType: 'apartment',
  experience: 'beginner',
  hasChildren: false,
  existingPets: 'none',
  dailyTime: '1-2',
}

export const defaultPreferences: PetPreferences = {
  species: 'any',
  size: 'any',
  ageGroup: 'any',
  energyLevel: 'any',
  careLevel: 'any',
}
