
import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  PawPrint,
  Dog,
  Cat,
  ImagePlus,
  Image,
  Activity,
  HeartHandshake,
  ShieldCheck,
  House,
  Users,
  PlusCircle,
  X,
  CheckCircle,
} from 'lucide-react'

import { usePets } from '../context/PetContext'
import type {
  PetFormData,
  Compatibility,
} from '../types/petForm'


// NEW: Convert selected image into a Data URL.
// This allows the image to be saved in localStorage.
const fileToDataUrl = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
      } else {
        reject(new Error('Unable to read image file.'))
      }
    }

    reader.onerror = () => {
      reject(new Error('Image conversion failed.'))
    }

    reader.readAsDataURL(file)
  })
}

// NEW: Convert form compatibility values into Pet interface values.
const toBooleanOrNull = (
  value: 'Yes' | 'No' | 'Unknown'
): boolean | null => {
  if (value === 'Yes') return true
  if (value === 'No') return false
  return null
}


const initialForm: PetFormData = {
  name: '',
  type: 'Dog',
  breed: '',
  ageMonths: '',
  gender: '',
  size: '',
  location: '',

  energyLevel: '',
  careLevel: '',
  dailyActivityMinutes: '',
  experienceRequired: '',

  apartmentFriendly: 'Unknown',
  goodWithChildren: 'Unknown',
  goodWithDogs: 'Unknown',
  goodWithCats: 'Unknown',

  vaccinated: 'Unknown',
  description: '',
}

const inputClass = `
  w-full min-w-0 bg-white border border-border
  rounded-xl px-4 py-3 text-navy
  outline-none focus:border-primary
  focus:ring-2 focus:ring-primary/20
  transition-colors
`

const labelClass = `
  block text-sm font-medium text-navy mb-2
`

const sectionClass = `
  bg-white border border-border
  rounded-2xl p-5 sm:p-7
`

const AddPetPage = () => {

  const { addPet } = usePets()
  
  const [form, setForm] =
    useState<PetFormData>(initialForm)

  const [imageFile, setImageFile] =
    useState<File | null>(null)

  const [imagePreview, setImagePreview] =
    useState('')

  const [error, setError] = useState('')
  const [imageError, setImageError] = useState('')
  const [success, setSuccess] = useState(false)

  const fileInputRef =
    useRef<HTMLInputElement>(null)

  // Update form fields
  const updateField = <K extends keyof PetFormData,>(
    field: K,
    value: PetFormData[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))

    setError('')
    setSuccess(false)
  }

  // Create and clean up image preview
  useEffect(() => {
    if (!imageFile) {
      setImagePreview('')
      return
    }

    const previewUrl = URL.createObjectURL(imageFile)

    setImagePreview(previewUrl)

    return () => {
      URL.revokeObjectURL(previewUrl)
    }
  }, [imageFile])

  // Handle photo selection
  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]

    if (!file) return

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ]

    setSuccess(false)

    if (!allowedTypes.includes(file.type)) {
      setImageError(
        'Please select a JPG, PNG or WEBP image.'
      )
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError(
        'Image size must be less than or equal to 5 MB.'
      )
      event.target.value = ''
      return
    }

    setImageFile(file)
    setImageError('')
    setError('')
  }

  // Remove selected photo
  const removeImage = () => {
    setImageFile(null)
    setImageError('')
    setSuccess(false)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

// UPDATED: Handle form submission and save pet in shared context.
const handleSubmit = async (
  event: FormEvent<HTMLFormElement>
) => {
  event.preventDefault()

  if (!imageFile) {
    setError('Please upload a pet photo.')
    return
  }

  if (
    !form.name.trim() ||
    !form.breed.trim() ||
    !form.location.trim() ||
    !form.gender ||
    !form.size ||
    !form.energyLevel ||
    !form.careLevel ||
    !form.experienceRequired ||
    !form.description.trim()
  ) {
    setError('Please complete all required fields.')
    return
  }

  const age = Number(form.ageMonths)
  const activity = Number(form.dailyActivityMinutes)

  if (
    form.ageMonths.trim() === '' ||
    !Number.isInteger(age) ||
    age < 0 ||
    age > 360
  ) {
    setError('Please enter a valid age in months.')
    return
  }

  if (
    form.dailyActivityMinutes.trim() === '' ||
    !Number.isInteger(activity) ||
    activity < 0 ||
    activity > 1440
  ) {
    setError('Please enter valid daily activity minutes.')
    return
  }

  try {
    // NEW: Convert the image File into a persistent string.
    const imageDataUrl = await fileToDataUrl(imageFile)

    // NEW: Create an object matching the Pet interface.
    const petData = {
      name: form.name.trim(),

      // NEW: Pet interface uses lowercase species values.
      species: form.type.toLowerCase() as 'dog' | 'cat',

      breed: form.breed.trim(),
      ageMonths: age,
      gender: form.gender as 'Male' | 'Female',
      size: form.size as 'Small' | 'Medium' | 'Large',

      energyLevel: form.energyLevel as 'Low' | 'Medium' | 'High',
      careLevel: form.careLevel as 'Low' | 'Medium' | 'High',

      location: form.location.trim(),

      // NEW: Save the converted image string, not the File object.
      image: imageDataUrl,

      description: form.description.trim(),

      // NEW: Convert Yes/No/Unknown values into boolean values.
      vaccinated: form.vaccinated === 'Yes',

      // These fields are not currently collected by this form.
      // They use temporary default values until the form is extended.
      neutered: false,
      houseTrained: false,

      apartmentFriendly: toBooleanOrNull(form.apartmentFriendly),
      goodWithChildren: toBooleanOrNull(form.goodWithChildren),
      goodWithDogs: toBooleanOrNull(form.goodWithDogs),
      goodWithCats: toBooleanOrNull(form.goodWithCats),

      experienceRequired: form.experienceRequired as
        'Beginner' | 'Experienced',

      // Required fields in the Pet interface.
      shelterName: 'Not specified',

      // NEW: Pet interface uses status, not adoptionStatus.
      status: 'Available' as const,
    }

    // NEW: Add the pet to the shared PetContext.
    // PetContext generates the id and createdAt values.
    addPet(petData)

    setError('')
    setSuccess(true)

    // NEW: Clear the form after successfully adding the pet.
    setForm(initialForm)
    setImageFile(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }

  } catch (error) {
    console.error('Error adding pet:', error)
    setError('Unable to save pet. Please try again.')
  }
}

  const compatibilityFields = [
    {
      field: 'apartmentFriendly',
      label: 'Apartment Friendly',
      icon: House,
    },
    {
      field: 'goodWithChildren',
      label: 'Good With Children',
      icon: Users,
    },
    {
      field: 'goodWithDogs',
      label: 'Good With Dogs',
      icon: Dog,
    },
    {
      field: 'goodWithCats',
      label: 'Good With Cats',
      icon: Cat,
    },
  ] as const

  const compatibilityOptions: Compatibility[] = [
    'Yes',
    'No',
    'Unknown',
  ]

  const optionClass = (selected: boolean) =>
    `flex items-center justify-center gap-2
    rounded-xl border px-3 py-3 text-sm
    font-medium transition-colors ${
      selected
        ? 'bg-primary-dark text-white border-primary-dark'
        : 'bg-white text-navy border-border hover:bg-soft-blue'
    }`

  return (
    <section className="min-h-screen bg-page-bg py-8 sm:py-12">

      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Back Button */}
        <Link
          to="/shelter/dashboard"
          className="inline-flex items-center gap-2
            text-primary-dark font-medium mb-7"
        >
          <ArrowLeft size={19} />
          Back to Dashboard
        </Link>

        {/* Page Header */}
        <div className="flex items-center gap-4 mb-8">

          <div className="w-14 h-14 shrink-0
            bg-soft-blue rounded-2xl flex
            items-center justify-center">

            <PawPrint
              size={28}
              className="text-primary"
            />

          </div>

          <div>
            <h1 className="text-3xl md:text-4xl
              font-bold text-navy">
              Add New Pet
            </h1>

            <p className="text-muted mt-2">
              Help a little soul find a loving forever home.
            </p>
          </div>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Section 01 - Pet Photo */}
          <div className={sectionClass}>

            <h2 className="flex items-center gap-3
              text-xl font-semibold text-navy mb-5">

              <Image className="text-primary" />
              Pet Photo

            </h2>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="hidden"
            />

            {imagePreview ? (

              <div className="relative max-w-sm mx-auto">

                <img
                  src={imagePreview}
                  alt="Selected pet preview"
                  className="w-full h-64 object-cover
                    rounded-2xl"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  aria-label="Remove selected photo"
                  className="absolute top-3 right-3
                    bg-white rounded-full p-2
                    text-red-500 shadow-md"
                >
                  <X size={20} />
                </button>

                <p className="text-sm text-muted
                  text-center mt-3 break-all">
                  {imageFile?.name}
                </p>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="block mx-auto mt-3
                    text-primary-dark text-sm font-medium"
                >
                  Change Photo
                </button>

              </div>

            ) : (

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed
                  border-primary/30 rounded-2xl
                  bg-page-bg hover:bg-soft-blue
                  py-10 px-4 flex flex-col
                  items-center transition-colors"
              >

                <div className="w-16 h-16 rounded-full
                  bg-soft-blue flex items-center
                  justify-center mb-4">

                  <ImagePlus
                    size={30}
                    className="text-primary"
                  />

                </div>

                <span className="font-medium text-primary-dark">
                  Click to upload a pet photo
                </span>

                <span className="text-sm text-muted mt-2">
                  JPG, PNG or WEBP · Maximum 5 MB
                </span>

              </button>

            )}

            {imageError && (
              <p role="alert" className="text-red-600 text-sm mt-3">
                {imageError}
              </p>
            )}

          </div>

          {/* Section 02 - Basic Information */}
          <div className={sectionClass}>

            <h2 className="flex items-center gap-3
              text-xl font-semibold text-navy mb-6">

              <PawPrint className="text-primary" />
              Basic Information

            </h2>

            <fieldset className="mb-6">

              <legend className={labelClass}>
                Pet Type *
              </legend>

              <div className="grid grid-cols-2 gap-4">

                {([
                  { type: 'Dog', icon: Dog },
                  { type: 'Cat', icon: Cat },
                ] as const).map((item) => (

                  <button
                    key={item.type}
                    type="button"
                    aria-pressed={form.type === item.type}
                    onClick={() => updateField('type', item.type)}
                    className={`flex flex-col items-center
                      gap-3 border rounded-2xl py-5
                      transition-colors ${
                        form.type === item.type
                          ? 'bg-soft-blue border-primary text-primary-dark'
                          : 'bg-white border-border text-muted hover:bg-page-bg'
                      }`}
                  >

                    <item.icon size={30} />

                    <span className="font-medium">
                      {item.type}
                    </span>

                  </button>

                ))}

              </div>

            </fieldset>

            <div className="grid grid-cols-1
              sm:grid-cols-2 gap-5">

              <div>
                <label htmlFor="name" className={labelClass}>
                  Pet Name *
                </label>

                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    updateField('name', e.target.value)
                  }
                  placeholder="e.g. Charlie"
                  className={inputClass}
                  maxLength={80}
                  required
                />
              </div>

              <div>
                <label htmlFor="breed" className={labelClass}>
                  Breed *
                </label>

                <input
                  id="breed"
                  type="text"
                  value={form.breed}
                  onChange={(e) =>
                    updateField('breed', e.target.value)
                  }
                  placeholder="e.g. Golden Retriever"
                  className={inputClass}
                  maxLength={100}
                  required
                />
              </div>

              <div>
                <label htmlFor="age" className={labelClass}>
                  Age (Months) *
                </label>

                <input
                  id="age"
                  type="number"
                  min="0"
                  max="360"
                  step="1"
                  value={form.ageMonths}
                  onChange={(e) =>
                    updateField('ageMonths', e.target.value)
                  }
                  placeholder="e.g. 24"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="gender" className={labelClass}>
                  Gender *
                </label>

                <select
                  id="gender"
                  value={form.gender}
                  onChange={(e) =>
                    updateField(
                      'gender',
                      e.target.value as PetFormData['gender']
                    )
                  }
                  className={inputClass}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div>
                <label htmlFor="size" className={labelClass}>
                  Size *
                </label>

                <select
                  id="size"
                  value={form.size}
                  onChange={(e) =>
                    updateField(
                      'size',
                      e.target.value as PetFormData['size']
                    )
                  }
                  className={inputClass}
                  required
                >
                  <option value="">Select size</option>
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                </select>
              </div>

              <div>
                <label htmlFor="location" className={labelClass}>
                  Location *
                </label>

                <input
                  id="location"
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    updateField('location', e.target.value)
                  }
                  placeholder="e.g. Colombo"
                  className={inputClass}
                  maxLength={100}
                  required
                />
              </div>

            </div>

          </div>

          {/* Section 03 - Lifestyle & Care */}
          <div className={sectionClass}>

            <h2 className="flex items-center gap-3
              text-xl font-semibold text-navy mb-6">

              <Activity className="text-primary shrink-0" />
              Lifestyle & Care Requirements

            </h2>

            <div className="space-y-6">

              {([
                { field: 'energyLevel', label: 'Energy Level' },
                { field: 'careLevel', label: 'Care Level' },
              ] as const).map((group) => (

                <fieldset key={group.field}>

                  <legend className={labelClass}>
                    {group.label} *
                  </legend>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3">

                    {(['Low', 'Medium', 'High'] as const)
                      .map((option) => (

                        <button
                          key={option}
                          type="button"
                          aria-pressed={form[group.field] === option}
                          onClick={() =>
                            updateField(group.field, option)
                          }
                          className={optionClass(
                            form[group.field] === option
                          )}
                        >
                          {option}
                        </button>

                      ))}

                  </div>

                </fieldset>

              ))}

              <div className="grid grid-cols-1
                sm:grid-cols-2 gap-5">

                <div>
                  <label
                    htmlFor="dailyActivity"
                    className={labelClass}
                  >
                    Daily Activity (Minutes) *
                  </label>

                  <input
                    id="dailyActivity"
                    type="number"
                    min="0"
                    max="1440"
                    step="1"
                    value={form.dailyActivityMinutes}
                    onChange={(e) =>
                      updateField(
                        'dailyActivityMinutes',
                        e.target.value
                      )
                    }
                    placeholder="e.g. 60"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="experience"
                    className={labelClass}
                  >
                    Experience Required *
                  </label>

                  <select
                    id="experience"
                    value={form.experienceRequired}
                    onChange={(e) =>
                      updateField(
                        'experienceRequired',
                        e.target.value as PetFormData['experienceRequired']
                      )
                    }
                    className={inputClass}
                    required
                  >
                    <option value="">Select experience</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Experienced">Experienced</option>
                  </select>
                </div>

              </div>

            </div>

          </div>

          {/* Section 04 - Compatibility */}
          <div className={sectionClass}>

            <h2 className="flex items-center gap-3
              text-xl font-semibold text-navy mb-2">

              <HeartHandshake
                className="text-primary shrink-0"
              />

              Compatibility Information

            </h2>

            <p className="text-sm text-muted mb-6">
              Help us understand the ideal home for this pet.
            </p>

            <div className="grid grid-cols-1
              md:grid-cols-2 gap-4">

              {compatibilityFields.map((item) => (

                <fieldset
                  key={item.field}
                  className="bg-page-bg rounded-2xl p-4"
                >

                  <legend className="sr-only">
                    {item.label}
                  </legend>

                  <div className="flex items-center gap-2
                    text-navy font-medium text-sm mb-4">

                    <item.icon
                      size={19}
                      className="text-primary"
                    />

                    {item.label}

                  </div>

                  <div className="grid grid-cols-3 gap-2">

                    {compatibilityOptions.map((option) => (

                      <button
                        key={option}
                        type="button"
                        aria-pressed={form[item.field] === option}
                        onClick={() =>
                          updateField(item.field, option)
                        }
                        className={optionClass(
                          form[item.field] === option
                        )}
                      >
                        {option}
                      </button>

                    ))}

                  </div>

                </fieldset>

              ))}

            </div>

          </div>

          {/* Section 05 - Health & Description */}
          <div className={sectionClass}>

            <h2 className="flex items-center gap-3
              text-xl font-semibold text-navy mb-6">

              <ShieldCheck className="text-primary" />
              Health Information

            </h2>

            <fieldset className="mb-6">

              <legend className={labelClass}>
                Vaccination Status
              </legend>

              <div className="grid grid-cols-3 gap-3">

                {compatibilityOptions.map((option) => (

                  <button
                    key={option}
                    type="button"
                    aria-pressed={form.vaccinated === option}
                    onClick={() =>
                      updateField('vaccinated', option)
                    }
                    className={optionClass(
                      form.vaccinated === option
                    )}
                  >
                    {option}
                  </button>

                ))}

              </div>

            </fieldset>

            <div>

              <label
                htmlFor="description"
                className={labelClass}
              >
                About the Pet *
              </label>

              <textarea
                id="description"
                rows={5}
                maxLength={1000}
                value={form.description}
                onChange={(e) =>
                  updateField('description', e.target.value)
                }
                placeholder="Tell us about the pet's personality, behaviour and special care requirements..."
                className={inputClass}
                required
              />

              <p className="text-xs text-muted text-right mt-2">
                {form.description.length}/1000
              </p>

            </div>

          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200
                text-red-600 rounded-xl p-4 text-sm"
            >
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div
              role="status"
              className="flex items-start gap-3
                bg-green-50 border border-green-200
                text-green-700 rounded-xl p-4 text-sm"
            >
              <CheckCircle size={21} className="shrink-0" />

              <div>
                {/* UPDATED: Show actual save success message. */}
                  <p className="font-semibold">
                    Pet added successfully!
                  </p>

                  <p className="mt-1">
                    The pet is now available in the shared pet list.
                  </p>
              </div>

            </div>
          )}

          {/* Form Actions */}
          <div className="flex flex-col-reverse
            sm:flex-row sm:justify-end gap-3 pt-2">

            <Link
              to="/shelter/dashboard"
              className="inline-flex items-center
                justify-center border border-border
                bg-white text-navy rounded-full
                px-8 py-3.5 font-medium
                hover:bg-soft-blue transition-colors"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="inline-flex items-center
                justify-center gap-2 bg-primary-dark
                hover:bg-primary text-white
                rounded-full px-8 py-3.5
                font-medium transition-colors"
            >
              <PlusCircle size={20} />
              Add Pet
            </button>

          </div>

        </form>

      </div>

    </section>
  )
}

export default AddPetPage
