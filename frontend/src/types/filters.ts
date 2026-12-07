export interface PetFilters {
  species: 'all' | 'dog' | 'cat'
  size: 'all' | 'Small' | 'Medium' | 'Large'
  energyLevel: 'all' | 'Low' | 'Medium' | 'High'
  ageGroup: 'all' | 'young' | 'adult' | 'senior'
  apartmentFriendly: boolean
}

export const defaultFilters: PetFilters = {
  species: 'all',
  size: 'all',
  energyLevel: 'all',
  ageGroup: 'all',
  apartmentFriendly: false,
}