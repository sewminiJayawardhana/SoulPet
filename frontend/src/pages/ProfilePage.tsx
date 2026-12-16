import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

import {
  UserRound,
  Save,
  Sparkles,
  ArrowRight,
} from 'lucide-react'

import { apiClient } from '../api/client'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { getErrorMessage } from '../utils/getErrorMessage'

interface ProfileForm {
  fullName: string
  email: string
  phone: string
  shelterName: string
}

const ProfilePage = () => {
  const { user, isAuthenticated, refreshUser } = useAuth()
  const toast = useToast()

  const [profile, setProfile] = useState<ProfileForm>({
    fullName: '',
    email: '',
    phone: '',
    shelterName: '',
  })

  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (user) {
      setProfile({
        fullName: user.fullName ?? '',
        email: user.email ?? '',
        phone: user.phone ?? '',
        shelterName: user.shelterName ?? '',
      })
    }
  }, [user])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!isAuthenticated) {
      toast.error('Please sign in to update your profile.')
      return
    }

    setSaving(true)

    try {
      await apiClient.patch('/users/me', {
        fullName: profile.fullName.trim(),
        phone: profile.phone.trim() || undefined,
        ...(user?.role === 'shelter'
          ? { shelterName: profile.shelterName.trim() || undefined }
          : {}),
      })

      await refreshUser()
      toast.success('Profile updated successfully.')
    } catch (err) {
      toast.error(getErrorMessage(err, 'Unable to update profile.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="bg-page-bg min-h-[70vh] py-10 px-4">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl md:text-4xl
          font-bold text-navy mb-2">
          My Profile
        </h1>

        <p className="text-muted mb-8">
          Manage your account and lifestyle preferences.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-border
            rounded-3xl p-6 md:p-8"
        >

          <div className="flex items-center gap-5
            pb-7 border-b border-border">

            <div className="w-16 h-16 rounded-full
              bg-soft-blue flex items-center
              justify-center shrink-0">

              <UserRound
                size={32}
                className="text-primary"
              />

            </div>

            <div>
              <h2 className="text-xl font-bold text-navy">
                {profile.fullName || 'Your Profile'}
              </h2>

              <p className="text-muted text-sm capitalize">
                {user?.role === 'admin'
                  ? 'Administrator'
                  : user?.role === 'shelter'
                    ? 'Shelter Account'
                    : 'Pet Adopter'}
              </p>
            </div>

          </div>

          <h2 className="text-lg font-semibold
            text-navy my-5">
            Personal Information
          </h2>

          <div className="grid grid-cols-1
            sm:grid-cols-2 gap-4">

            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-navy mb-1.5"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={profile.fullName}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    fullName: event.target.value,
                  }))
                }
                className="w-full border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary text-navy"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-navy mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={profile.email}
                readOnly
                disabled
                className="w-full border border-border bg-page-bg rounded-xl px-4 py-2.5 text-sm text-muted cursor-not-allowed"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-navy mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={profile.phone}
                onChange={(event) =>
                  setProfile((prev) => ({
                    ...prev,
                    phone: event.target.value,
                  }))
                }
                placeholder="Enter your phone number"
                className="w-full border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary text-navy"
              />
            </div>

            {user?.role === 'shelter' && (
              <div>
                <label
                  htmlFor="shelterName"
                  className="block text-sm font-medium text-navy mb-1.5"
                >
                  Shelter Name
                </label>
                <input
                  id="shelterName"
                  type="text"
                  value={profile.shelterName}
                  onChange={(event) =>
                    setProfile((prev) => ({
                      ...prev,
                      shelterName: event.target.value,
                    }))
                  }
                  placeholder="Enter your shelter name"
                  className="w-full border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary text-navy"
                />
              </div>
            )}

          </div>

          <button
            type="submit"
            disabled={saving || !isAuthenticated}
            className="mt-6 inline-flex items-center
              justify-center gap-2 bg-primary-dark hover:bg-navy
              disabled:opacity-60 text-white rounded-full
              px-6 py-2.5 text-sm font-medium transition-colors"
          >
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>

        </form>

        <div className="bg-white border border-border
          rounded-3xl p-6 md:p-8 mt-6">

          <h2 className="flex items-center gap-2.5
            text-lg font-semibold text-navy mb-2">

            <Sparkles size={20} className="text-primary" />
            My Lifestyle Preferences

          </h2>

          <p className="text-muted text-sm mb-5">
            Update your lifestyle information to discover
            pets that may suit you better.
          </p>

          <Link
            to="/find-my-pet"
            className="inline-flex items-center gap-2
              bg-soft-blue text-primary-dark
              rounded-full px-5 py-2.5 text-sm font-medium"
          >
            Update Matching Preferences
            <ArrowRight size={16} />
          </Link>

        </div>

      </div>

    </section>
  )
}

export default ProfilePage
