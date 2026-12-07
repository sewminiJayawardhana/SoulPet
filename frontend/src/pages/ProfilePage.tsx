
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Link } from 'react-router-dom'

import {
  UserRound,
  Save,
  Sparkles,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'

interface Profile {
  fullName: string
  email: string
  phone: string
  city: string
}

const ProfilePage = () => {
  const [profile, setProfile] = useState<Profile>({
    fullName: '',
    email: '',
    phone: '',
    city: '',
  })

  const [saved, setSaved] = useState(false)

  const fields = [
    { name: 'fullName', label: 'Full Name', type: 'text' },
    { name: 'email', label: 'Email Address', type: 'email' },
    { name: 'phone', label: 'Phone Number', type: 'tel' },
    { name: 'city', label: 'City', type: 'text' },
  ] as const

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaved(true)
  }

  return (
    <section className="bg-page-bg min-h-[70vh] py-12 px-4">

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

            <div className="w-20 h-20 rounded-full
              bg-soft-blue flex items-center
              justify-center shrink-0">

              <UserRound
                size={38}
                className="text-primary"
              />

            </div>

            <div>
              <h2 className="text-xl font-bold text-navy">
                {profile.fullName || 'Your Profile'}
              </h2>

              <p className="text-muted">Pet Adopter</p>
            </div>

          </div>

          <h2 className="text-xl font-semibold
            text-navy my-6">
            Personal Information
          </h2>

          <div className="grid grid-cols-1
            sm:grid-cols-2 gap-5">

            {fields.map((field) => (

              <div key={field.name}>

                <label
                  htmlFor={field.name}
                  className="block text-sm font-medium
                    text-navy mb-2"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  type={field.type}
                  value={profile[field.name]}
                  onChange={(event) => {
                    setProfile((previous) => ({
                      ...previous,
                      [field.name]: event.target.value,
                    }))

                    setSaved(false)
                  }}
                  className="w-full border border-border
                    rounded-xl px-4 py-3 outline-none
                    focus:border-primary text-navy"
                  required
                />

              </div>

            ))}

          </div>

          {saved && (
            <div
              role="status"
              className="flex items-center gap-2
                text-green-700 bg-green-50
                rounded-xl p-4 mt-6 text-sm"
            >
              <CheckCircle size={19} />
              Profile changes saved for this preview.
            </div>
          )}

          <button
            type="submit"
            className="mt-7 inline-flex items-center
              justify-center gap-2 bg-primary-dark
              text-white rounded-full px-7 py-3"
          >
            <Save size={18} />
            Save Changes
          </button>

        </form>

        <div className="bg-white border border-border
          rounded-3xl p-6 md:p-8 mt-6">

          <h2 className="flex items-center gap-3
            text-xl font-semibold text-navy mb-3">

            <Sparkles className="text-primary" />
            My Lifestyle Preferences

          </h2>

          <p className="text-muted mb-6">
            Update your lifestyle information to discover
            pets that may suit you better.
          </p>

          <Link
            to="/find-my-pet"
            className="inline-flex items-center gap-2
              bg-soft-blue text-primary-dark
              rounded-full px-6 py-3 font-medium"
          >
            Update Matching Preferences
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  )
}

export default ProfilePage
