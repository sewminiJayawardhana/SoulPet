export type UserRole = 'adopter' | 'shelter'

export interface RegisterFormData {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  role: UserRole
  shelterName: string
}