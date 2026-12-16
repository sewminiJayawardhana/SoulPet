import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { apiClient } from '../api/client'
import { useAuth } from './AuthContext'
import { useToast } from './ToastContext'
import { getErrorMessage } from '../utils/getErrorMessage'
import { AdoptionContext } from './adoptionContext'

import type {
  AdoptionApplication,
  AdoptionFormData,
  ApplicationStatus,
} from '../types/adoption'

interface BackendAdoption {
  id: string
  userId: string
  petId: string
  phone: string
  address: string
  housingType: string
  hasOtherPets: boolean
  petExperience?: string | null
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  user?: {
    fullName?: string
    email?: string
  }
}

const mapStatus = (status: BackendAdoption['status']): ApplicationStatus => {
  if (status === 'approved') return 'Approved'
  if (status === 'rejected') return 'Rejected'
  return 'Pending'
}

const mapBackendAdoption = (item: BackendAdoption): AdoptionApplication => ({
  id: item.id,
  petId: item.petId,
  fullName: item.user?.fullName ?? '',
  email: item.user?.email ?? '',
  phone: item.phone,
  city: '',
  address: item.address,
  homeType: item.housingType,
  experience: item.petExperience ?? '',
  reason: item.reason,
  agreed: true,
  status: mapStatus(item.status),
  submittedAt: item.createdAt,
})

interface Props {
  children: ReactNode
}

const AdoptionProvider = ({ children }: Props) => {
  const { isAuthenticated, user } = useAuth()
  const toast = useToast()
  const [applications, setApplications] = useState<AdoptionApplication[]>([])

  const refreshApplications = useCallback(async () => {
    if (!isAuthenticated || !user) {
      setApplications([])
      return
    }

    const endpoint =
      user.role === 'admin' || user.role === 'shelter'
        ? '/adoptions'
        : '/adoptions/my-applications'

    try {
      const { data } = await apiClient.get<BackendAdoption[]>(endpoint)
      setApplications(data.map(mapBackendAdoption))
    } catch (error) {
      toast.error(
        getErrorMessage(error, 'Unable to load adoption applications.')
      )
    }
  }, [isAuthenticated, user, toast])

  useEffect(() => {
    void refreshApplications()
  }, [refreshApplications])

  const hasApplied = (petId: string) => {
    return applications.some(
      (application) => application.petId === petId
    )
  }

  const submitApplication = (
    petId: string,
    data: AdoptionFormData
  ): boolean => {
    if (!isAuthenticated || hasApplied(petId)) {
      return false
    }

    const tempId = crypto.randomUUID()
    const optimisticApplication: AdoptionApplication = {
      ...data,
      id: tempId,
      petId,
      status: 'Pending',
      submittedAt: new Date().toISOString(),
    }

    setApplications((previous) => [...previous, optimisticApplication])

    apiClient
      .post<BackendAdoption>('/adoptions', {
        petId,
        phone: data.phone,
        address: data.address,
        housingType: data.homeType || 'Apartment',
        hasOtherPets: false,
        petExperience: data.experience,
        reason: data.reason,
      })
      .then(({ data: saved }) => {
        setApplications((previous) =>
          previous.map((app) =>
            app.id === tempId ? mapBackendAdoption(saved) : app
          )
        )
        toast.success('Adoption application submitted successfully!')
      })
      .catch((error) => {
        toast.error(
          getErrorMessage(error, 'Unable to submit adoption application.')
        )
        setApplications((previous) =>
          previous.filter((app) => app.id !== tempId)
        )
      })

    return true
  }

  const updateStatus = async (
    applicationId: string,
    status: ApplicationStatus
  ): Promise<void> => {
    const previousApplications = applications

    setApplications((previous) =>
      previous.map((application) =>
        application.id === applicationId
          ? { ...application, status }
          : application
      )
    )

    try {
      await apiClient.patch<BackendAdoption>(
        `/adoptions/${applicationId}/review`,
        {
          status: status.toLowerCase(),
        }
      )
      await refreshApplications()
    } catch (error) {
      console.error('Unable to update application status', error)
      setApplications(previousApplications)
      throw error
    }
  }

  return (
    <AdoptionContext.Provider
      value={{
        applications,
        submitApplication,
        hasApplied,
        updateStatus,
      }}
    >
      {children}
    </AdoptionContext.Provider>
  )
}

export default AdoptionProvider
