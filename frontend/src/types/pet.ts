export interface Pet {
  id: string
  name: string
  species: 'dog' | 'cat'
  breed: string
  ageMonths: number
  gender: 'Male' | 'Female'
  size: 'Small' | 'Medium' | 'Large'
  energyLevel: 'Low' | 'Medium' | 'High'
  location: string
  image: string
  description: string
  vaccinated: boolean
  neutered: boolean
  houseTrained: boolean
  apartmentFriendly: boolean
  goodWithChildren: boolean | null
  goodWithDogs: boolean | null
  goodWithCats: boolean | null
  careLevel: 'Low' | 'Medium' | 'High'
  experienceRequired: 'Beginner' | 'Experienced'
  shelterName: string
  status: 'Available' | 'Pending' | 'Adopted'
  createdAt: string
}