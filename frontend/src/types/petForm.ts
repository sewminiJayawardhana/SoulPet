export type PetType = 'Dog' | 'Cat'

export type PetGender = 'Male' | 'Female'

export type PetSize = 'Small' | 'Medium' | 'Large'

export type RequirementLevel = 'Low' | 'Medium' | 'High'

export type Compatibility = 'Yes' | 'No' | 'Unknown'

export type ExperienceLevel = 'Beginner' | 'Experienced'

export interface PetFormData {
  name: string
  type: PetType
  breed: string
  ageMonths: string
  gender: PetGender | ''
  size: PetSize | ''
  location: string

  energyLevel: RequirementLevel | ''
  careLevel: RequirementLevel | ''
  dailyActivityMinutes: string
  experienceRequired: ExperienceLevel | ''

  apartmentFriendly: Compatibility
  goodWithChildren: Compatibility
  goodWithDogs: Compatibility
  goodWithCats: Compatibility

  vaccinated: Compatibility
  description: string
}