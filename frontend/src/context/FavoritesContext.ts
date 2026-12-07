
import { createContext } from 'react'

export interface FavoritesContextType {
  favoriteIds: string[]
  toggleFavorite: (petId: string) => void
  removeFavorite: (petId: string) => void
  isFavorite: (petId: string) => boolean
}

export const FavoritesContext =
  createContext<FavoritesContextType | undefined>(
    undefined
  )
