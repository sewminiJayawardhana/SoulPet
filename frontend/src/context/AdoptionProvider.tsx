
import { useState } from 'react'
import type { ReactNode } from 'react'

import { AdoptionContext } from './adoptionContext'

import type {
  AdoptionApplication,
  AdoptionFormData,
  ApplicationStatus,
} from '../types/adoption'

interface Props {
  children: ReactNode
}

const AdoptionProvider = ({ children }: Props) => {
  const [applications, setApplications] =
    useState<AdoptionApplication[]>([])

  const hasApplied = (petId: string) => {
    return applications.some(
      (application) => application.petId === petId
    )
  }

  const submitApplication = (
    petId: string,
    data: AdoptionFormData
  ): boolean => {

    if (hasApplied(petId)) {
      return false
    }

    const newApplication: AdoptionApplication = {
      ...data,
      id: crypto.randomUUID(),
      petId,
      status: 'Pending',
      submittedAt: new Date().toISOString(),
    }

    setApplications((previous) => {
      if (previous.some((app) => app.petId === petId)) {
        return previous
      }

      return [...previous, newApplication]
    })

    return true
  }

  const updateStatus = (
    applicationId: string,
    status: ApplicationStatus
  ) => {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === applicationId
          ? { ...application, status }
          : application
      )
    )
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
