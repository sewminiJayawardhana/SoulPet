
import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'

import { FavoritesContext } from './FavoritesContext'

const STORAGE_KEY = 'soul-pet-favorites'

interface Props {
  children: ReactNode
}

const FavoritesProvider = ({ children }: Props) => {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(
    () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)

        if (!saved) return []

        const parsed = JSON.parse(saved)

        return Array.isArray(parsed)
          ? [...new Set(parsed.map(String))]
          : []
      } catch {
        return []
      }
    }
  )

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favoriteIds)
      )
    } catch (error) {
      console.error('Unable to save favorites', error)
    }
  }, [favoriteIds])

  const toggleFavorite = (petId: string) => {
    setFavoriteIds((previous) =>
      previous.includes(petId)
        ? previous.filter((id) => id !== petId)
        : [...previous, petId]
    )
  }

  const removeFavorite = (petId: string) => {
    setFavoriteIds((previous) =>
      previous.filter((id) => id !== petId)
    )
  }

  const isFavorite = (petId: string) => {
    return favoriteIds.includes(petId)
  }

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        toggleFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export default FavoritesProvider
