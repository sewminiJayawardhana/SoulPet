export type UserRole = 'adopter' | 'shelter'
export type AccountRole = UserRole | 'admin'

export interface RegisterFormData {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  role: UserRole
  shelterName: string
}