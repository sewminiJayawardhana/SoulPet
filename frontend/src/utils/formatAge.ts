export const formatAge = (months: number): string => {
  if (months < 12) {
    return `${months} ${months === 1 ? 'month' : 'months'}`
  }

  const years = Math.floor(months / 12)
  const remainingMonths = months % 12

  const yearText = `${years} ${years === 1 ? 'year' : 'years'}`

  if (remainingMonths === 0) {
    return yearText
  }

  return `${yearText} ${remainingMonths} ${
    remainingMonths === 1 ? 'month' : 'months'
  }`
}