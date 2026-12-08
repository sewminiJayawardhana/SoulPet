
import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Link,
  useParams,
  useNavigate,
} from 'react-router-dom'

import {
  ArrowLeft,
  UserRound,
  House,
  Send,
  MapPin,
  ClipboardCheck,
} from 'lucide-react'

// NEW: Get pets from shared PetContext
import { usePets } from '../context/PetContext'
import { useAdoption } from '../hooks/useAdoption'
import type { AdoptionFormData } from '../types/adoption'

const initialForm: AdoptionFormData = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  address: '',
  homeType: '',
  experience: '',
  reason: '',
  agreed: false,
}

const inputClass = `
  w-full border border-border rounded-xl
  px-4 py-3 bg-white text-navy
  outline-none focus:ring-2 focus:ring-primary/30
  focus:border-primary transition-colors
`

const AdoptionApplicationPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { submitApplication, hasApplied } = useAdoption()

  // NEW: Get all pets from shared context
  const { pets } = usePets()

  // UPDATED: Find selected pet from shared pets list
  const pet = pets.find(
    (item) => String(item.id) === String(id)
  )

  const [form, setForm] =
    useState<AdoptionFormData>(initialForm)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const updateField = <K extends keyof AdoptionFormData,>(
    field: K,
    value: AdoptionFormData[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))

    setError('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!pet) return

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.city.trim() ||
      !form.address.trim() ||
      !form.homeType ||
      !form.experience ||
      !form.reason.trim()
    ) {
      setError('Please complete all required fields.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    const phone = form.phone.replace(/[\s-]/g, '')

    if (!/^(0\d{9}|\+94\d{9})$/.test(phone)) {
      setError('Please enter a valid Sri Lankan phone number.')
      return
    }

    if (!form.agreed) {
      setError('Please accept the adoption responsibilities.')
      return
    }

    const submitted = submitApplication(
      String(pet.id),
      form
    )

    if (!submitted) {
      setError('You have already applied for this pet.')
      return
    }

    setSuccess(true)
  }

  if (!pet) {
    return (
      <section className="min-h-[60vh] text-center py-20">
        <h1 className="text-2xl font-bold text-navy">
          Pet Not Found
        </h1>

        <Link
          to="/pets"
          className="text-primary inline-block mt-5"
        >
          Browse Pets
        </Link>
      </section>
    )
  }

  if (success || hasApplied(String(pet.id))) {
    return (
      <section className="bg-page-bg min-h-[70vh] py-16 px-4">

        <div className="max-w-xl mx-auto bg-white
          rounded-3xl border border-border p-10 text-center">

          <div className="w-24 h-24 rounded-full
            bg-soft-blue mx-auto flex items-center
            justify-center mb-6">

            <ClipboardCheck
              size={46}
              className="text-primary"
            />

          </div>

          <h1 className="text-3xl font-bold text-navy mb-4">
            {success
              ? 'Application Submitted!'
              : 'Already Applied'}
          </h1>

          <p className="text-muted leading-relaxed mb-8">
            Your adoption application for {pet.name}
            is available in My Applications.
            You can track its current status there.
          </p>

          <button
            onClick={() => navigate('/my-applications')}
            className="bg-primary-dark text-white
              rounded-full px-7 py-3 font-medium"
          >
            View My Applications
          </button>

        </div>
      </section>
    )
  }

  const personalFields = [
    { name: 'fullName', label: 'Full Name', type: 'text' },
    { name: 'email', label: 'Email Address', type: 'email' },
    { name: 'phone', label: 'Phone Number', type: 'tel' },
    { name: 'city', label: 'City', type: 'text' },
  ] as const

  return (
    <section className="min-h-[70vh] bg-page-bg py-10 px-4">

      <div className="max-w-4xl mx-auto">

        <Link
          to={`/pets/${pet.id}`}
          className="inline-flex items-center gap-2
            text-primary-dark mb-7 font-medium"
        >
          <ArrowLeft size={19} />
          Back to Pet Details
        </Link>

        <div className="text-center mb-9">

          <h1 className="text-3xl md:text-4xl
            font-bold text-navy mb-3">
            Adoption Application
          </h1>

          <p className="text-muted">
            Take the first step towards a forever friendship.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border
            border-border p-5 sm:p-8 space-y-8"
        >

          {/* Selected Pet */}
          <div className="bg-soft-blue rounded-2xl
            p-4 flex flex-wrap sm:flex-nowrap items-center gap-5">

            <img
              src={pet.image}
              alt={pet.name}
              className="w-24 h-24 rounded-xl object-cover"
            />

            <div>
              <p className="text-sm text-muted">
                You are applying to adopt
              </p>

              <h2 className="text-2xl font-bold text-navy">
                {pet.name}
              </h2>

              <p className="text-muted">
                {pet.breed}
              </p>

              <div className="flex items-center gap-2
                text-primary-dark text-sm mt-2">
                <MapPin size={15} />
                {pet.location}
              </div>
            </div>

          </div>

          {/* Personal Information */}
          <div>

            <h2 className="flex items-center gap-3
              text-xl font-semibold text-navy mb-6">

              <UserRound className="text-primary" />
              Personal Information

            </h2>

            <div className="grid grid-cols-1
              sm:grid-cols-2 gap-5">

              {personalFields.map((field) => (
                <div key={field.name}>

                  <label
                    htmlFor={field.name}
                    className="block text-navy
                      font-medium mb-2 text-sm"
                  >
                    {field.label} *
                  </label>

                  <input
                    id={field.name}
                    type={field.type}
                    value={form[field.name]}
                    onChange={(event) =>
                      updateField(
                        field.name,
                        event.target.value
                      )
                    }
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    className={inputClass}
                    required
                  />

                </div>
              ))}

            </div>

            <div className="mt-5">

              <label
                htmlFor="address"
                className="block text-sm font-medium
                  text-navy mb-2"
              >
                Home Address *
              </label>

              <textarea
                id="address"
                rows={3}
                value={form.address}
                onChange={(event) =>
                  updateField('address', event.target.value)
                }
                className={inputClass}
                placeholder="Enter your home address"
                required
              />

            </div>

          </div>

          <hr className="border-border" />

          {/* Lifestyle Information */}
          <div>

            <h2 className="flex items-center gap-3
              text-xl font-semibold text-navy mb-6">

              <House className="text-primary" />
              Lifestyle & Home Environment

            </h2>

            <div className="space-y-6">

              {([
                {
                  field: 'homeType',
                  label: 'Home Type',
                  options: [
                    'Apartment',
                    'House with garden',
                  ],
                },
                {
                  field: 'experience',
                  label: 'Previous Pet Care Experience',
                  options: [
                    'Beginner',
                    'Experienced',
                  ],
                },
              ] as const).map((group) => (

                <fieldset key={group.field}>

                  <legend className="text-sm font-medium
                    text-navy mb-3">
                    {group.label} *
                  </legend>

                  <div className="grid grid-cols-1
                    sm:grid-cols-2 gap-3">

                    {group.options.map((option) => (

                      <button
                        key={option}
                        type="button"
                        aria-pressed={form[group.field] === option}
                        onClick={() =>
                          updateField(group.field, option)
                        }
                        className={`rounded-xl border
                          px-4 py-3 transition-colors ${
                            form[group.field] === option
                              ? 'bg-primary-dark text-white border-primary-dark'
                              : 'bg-white border-border text-navy hover:bg-soft-blue'
                          }`}
                      >
                        {option}
                      </button>

                    ))}

                  </div>

                </fieldset>

              ))}

              <div>

                <label
                  htmlFor="reason"
                  className="block text-sm font-medium
                    text-navy mb-2"
                >
                  Why would you like to adopt this pet? *
                </label>

                <textarea
                  id="reason"
                  rows={5}
                  value={form.reason}
                  onChange={(event) =>
                    updateField('reason', event.target.value)
                  }
                  placeholder="Tell us about your reasons..."
                  className={inputClass}
                  required
                />

              </div>

            </div>

          </div>

          <label className="flex items-start gap-3
            text-sm text-muted cursor-pointer">

            <input
              type="checkbox"
              checked={form.agreed}
              onChange={(event) =>
                updateField('agreed', event.target.checked)
              }
              className="w-5 h-5 shrink-0 accent-primary"
              required
            />

            I understand the responsibilities of pet
            adoption and agree to provide a safe and
            loving home for my adopted pet.

          </label>

          {error && (
            <div
              role="alert"
              className="bg-red-50 text-red-600
                rounded-xl p-4 text-sm"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center
              justify-center gap-3 bg-primary-dark
              hover:bg-primary text-white rounded-full
              py-4 font-medium transition-colors"
          >
            <Send size={19} />
            Submit Application
          </button>

        </form>

      </div>

    </section>
  )
}

export default AdoptionApplicationPage
