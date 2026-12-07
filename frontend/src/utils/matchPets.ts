
import type { Pet } from '../types/pet'
import type {
  MatchingProfile,
  MatchResult,
} from '../types/matching'

export const matchPets = (
  pets: Pet[],
  profile: MatchingProfile
): MatchResult[] => {
  const { lifestyle, preferences } = profile

  return pets

    // Filter available pets and known incompatibilities
    .filter((pet) => {
      if (pet.status !== 'Available') return false

      if (
        preferences.species !== 'any' &&
        pet.species !== preferences.species
      ) {
        return false
      }

      if (
        lifestyle.hasChildren &&
        pet.goodWithChildren === false
      ) {
        return false
      }

      const hasDogs =
        lifestyle.existingPets === 'dogs' ||
        lifestyle.existingPets === 'both'

      const hasCats =
        lifestyle.existingPets === 'cats' ||
        lifestyle.existingPets === 'both'

      if (hasDogs && pet.goodWithDogs === false) {
        return false
      }

      if (hasCats && pet.goodWithCats === false) {
        return false
      }

      return true
    })

    .map((pet): MatchResult => {
      let score = 0

      const reasons: string[] = []
      const concerns: string[] = []

      // 1. Home suitability - 20 points
      if (
        lifestyle.homeType !== 'apartment' ||
        pet.apartmentFriendly
      ) {
        score += 20

        if (lifestyle.homeType === 'apartment') {
          reasons.push('Suitable for apartment living')
        } else {
          reasons.push('No apartment restriction identified')
        }
      } else {
        concerns.push('May require more living space')
      }

      // 2. Experience - 15 points
      if (
        lifestyle.experience === 'experienced' ||
        pet.experienceRequired === 'Beginner'
      ) {
        score += 15
        reasons.push('Matches your pet care experience')
      } else {
        concerns.push('May require experienced pet care')
      }

      // 3. Children compatibility - 15 points
      if (!lifestyle.hasChildren) {
        score += 15
      } else if (pet.goodWithChildren === true) {
        score += 15
        reasons.push('Reported to be good with children')
      } else {
        concerns.push('Compatibility with children is unknown')
      }

      // 4. Existing pets compatibility - 15 points
      const hasDogs =
        lifestyle.existingPets === 'dogs' ||
        lifestyle.existingPets === 'both'

      const hasCats =
        lifestyle.existingPets === 'cats' ||
        lifestyle.existingPets === 'both'

      const dogsCompatible =
        !hasDogs || pet.goodWithDogs === true

      const catsCompatible =
        !hasCats || pet.goodWithCats === true

      if (dogsCompatible && catsCompatible) {
        score += 15

        if (hasDogs || hasCats) {
          reasons.push('Reported compatibility with your pets')
        }
      } else {
        concerns.push('Compatibility with existing pets needs verification')
      }

      // 5. Available time - 15 points
      const timeRank = {
        under1: 0,
        '1-2': 1,
        '2-3': 2,
        '3+': 3,
      }

      const levelRank = {
        Low: 1,
        Medium: 2,
        High: 3,
      }

      const requiredTime = Math.max(
        levelRank[pet.energyLevel],
        levelRank[pet.careLevel]
      )

      if (timeRank[lifestyle.dailyTime] >= requiredTime) {
        score += 15
        reasons.push('Matches the estimated daily care time')
      } else {
        concerns.push('May need more daily care or activity time')
      }

      // 6. Preferred size - 5 points
      if (
        preferences.size === 'any' ||
        preferences.size === pet.size
      ) {
        score += 5
      }

      // 7. Preferred age - 5 points
      const ageGroup =
        pet.ageMonths < 12
          ? 'young'
          : pet.ageMonths < 84
            ? 'adult'
            : 'senior'

      if (
        preferences.ageGroup === 'any' ||
        preferences.ageGroup === ageGroup
      ) {
        score += 5
      }

      // 8. Preferred energy - 5 points
      if (
        preferences.energyLevel === 'any' ||
        preferences.energyLevel === pet.energyLevel
      ) {
        score += 5
      }

      // 9. Preferred care level - 5 points
      if (
        preferences.careLevel === 'any' ||
        preferences.careLevel === pet.careLevel
      ) {
        score += 5
      }

      return {
        pet,
        score,
        reasons,
        concerns,
      }
    })

    // Minimum compatibility threshold
    .filter((result) => result.score >= 60)

    // Highest scores first
    .sort((a, b) => b.score - a.score)
}
