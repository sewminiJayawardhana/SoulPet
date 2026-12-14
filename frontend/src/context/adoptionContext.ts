import { createContext } from 'react'

import type {
  AdoptionApplication,
  AdoptionFormData,
  ApplicationStatus,
} from '../types/adoption'

interface AdoptionContextType {
  applications: AdoptionApplication[]

  submitApplication: (
    petId: string,
    data: AdoptionFormData
  ) => boolean

  hasApplied: (petId: string) => boolean

  updateStatus: (
    applicationId: string,
    status: ApplicationStatus
  ) => Promise<void>
}

export const AdoptionContext =
  createContext<AdoptionContextType | undefined>(
    undefined
  )