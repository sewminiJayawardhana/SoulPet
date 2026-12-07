export type ApplicationStatus =
  | 'Pending'
  | 'Approved'
  | 'Rejected'

export interface AdoptionFormData {
  fullName: string
  email: string
  phone: string
  city: string
  address: string
  homeType: string
  experience: string
  reason: string
  agreed: boolean
}

export interface AdoptionApplication
  extends AdoptionFormData {
  id: string
  petId: string
  status: ApplicationStatus
  submittedAt: string
}