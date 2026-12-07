import { useContext } from 'react'
import { AdoptionContext } from '../context/adoptionContext'

export const useAdoption = () => {
  const context = useContext(AdoptionContext)

  if (!context) {
    throw new Error(
      'useAdoption must be used within AdoptionProvider'
    )
  }

  return context
}