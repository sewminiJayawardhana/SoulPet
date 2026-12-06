
import {
  createContext,
  useState,
  useEffect,
} from 'react'
import type { ReactNode } from 'react'

interface FavoritesContextType {
  favorites: string[]
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

export const FavoritesContext =
  createContext<FavoritesContextType | undefined>(undefined)

export const FavoritesProvider = ({
  children,
}: {
  children: ReactNode
}) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('soul-pet-favorites')
      const parsed = saved ? JSON.parse(saved) : []

      return Array.isArray(parsed)
        ? parsed.filter((id) => typeof id === 'string')
        : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(
      'soul-pet-favorites',
      JSON.stringify(favorites)
    )
  }, [favorites])

  const toggleFavorite = (id: string) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((petId) => petId !== id)
        : [...previous, id]
    )
  }

  const isFavorite = (id: string) => favorites.includes(id)

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}
