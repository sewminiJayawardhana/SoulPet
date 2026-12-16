import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { apiClient } from '../api/client'
import { useAuth } from './AuthContext'
import { useToast } from './ToastContext'
import { getErrorMessage } from '../utils/getErrorMessage'
import { FavoritesContext } from './FavoritesContext'

interface BackendFavorite {
  id: string
  userId: string
  petId: string
  createdAt: string
}

interface Props {
  children: ReactNode
}

const FavoritesProvider = ({ children }: Props) => {
  const { isAuthenticated } = useAuth()
  const toast = useToast()
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  useEffect(() => {
    if (!isAuthenticated) {
      setFavoriteIds([])
      return
    }

    let cancelled = false

    apiClient
      .get<BackendFavorite[]>('/favorites')
      .then(({ data }) => {
        if (!cancelled) {
          setFavoriteIds(data.map((fav) => fav.petId))
        }
      })
      .catch((error) => {
        toast.error(getErrorMessage(error, 'Unable to load favorites.'))
      })

    return () => {
      cancelled = true
    }
  }, [isAuthenticated])

  const toggleFavorite = (petId: string) => {
    if (!isAuthenticated) {
      toast.info('Please sign in to save favorites.')
      return
    }

    const alreadyFavorite = favoriteIds.includes(petId)

    setFavoriteIds((previous) =>
      alreadyFavorite
        ? previous.filter((id) => id !== petId)
        : [...previous, petId]
    )

    const request = alreadyFavorite
      ? apiClient.delete(`/favorites/${petId}`)
      : apiClient.post(`/favorites/${petId}`)

    request
      .then(() => {
        toast.success(
          alreadyFavorite ? 'Removed from favorites.' : 'Added to favorites.'
        )
      })
      .catch((error) => {
        toast.error(getErrorMessage(error, 'Unable to update favorite.'))
        setFavoriteIds((previous) =>
          alreadyFavorite
            ? [...new Set([...previous, petId])]
            : previous.filter((id) => id !== petId)
        )
      })
  }

  const removeFavorite = (petId: string) => {
    if (!isAuthenticated) return

    setFavoriteIds((previous) => previous.filter((id) => id !== petId))

    apiClient
      .delete(`/favorites/${petId}`)
      .then(() => {
        toast.success('Removed from favorites.')
      })
      .catch((error) => {
        toast.error(getErrorMessage(error, 'Unable to remove favorite.'))
        setFavoriteIds((previous) => [...new Set([...previous, petId])])
      })
  }

  const isFavorite = (petId: string) => favoriteIds.includes(petId)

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
