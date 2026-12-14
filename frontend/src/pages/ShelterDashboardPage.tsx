import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

import {
  PawPrint,
  ClipboardList,
  Clock,
  CheckCircle,
  LayoutDashboard,
  XCircle,
  PlusCircle,
  Pencil,
  Trash2,
  X,
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'
import { usePets } from '../context/PetContext'
import { useAdoption } from '../hooks/useAdoption'
import type { Pet } from '../types/pet'

interface EditPetForm {
  name: string
  breed: string
  ageMonths: string
  size: Pet['size']
  energyLevel: Pet['energyLevel']
  careLevel: Pet['careLevel']
  location: string
  status: Pet['status']
  vaccinated: boolean
  apartmentFriendly: boolean
  description: string
}

const inputClass =
  'w-full border border-border rounded-xl px-3.5 py-2.5 text-sm bg-white text-navy outline-none focus:border-primary'

const ShelterDashboardPage = () => {
  const { user } = useAuth()
  const { applications, updateStatus } = useAdoption()
  const { pets, refreshPets, updatePet, deletePet } = usePets()

  const [reviewingId, setReviewingId] = useState<string | null>(null)
  const [reviewError, setReviewError] = useState('')

  const [editingPet, setEditingPet] = useState<Pet | null>(null)
  const [editForm, setEditForm] = useState<EditPetForm | null>(null)
  const [deletingPet, setDeletingPet] = useState<Pet | null>(null)
  const [savingEdit, setSavingEdit] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [petActionError, setPetActionError] = useState('')

  const openEditModal = (pet: Pet) => {
    setPetActionError('')
    setEditingPet(pet)
    setEditForm({
      name: pet.name,
      breed: pet.breed,
      ageMonths: String(pet.ageMonths),
      size: pet.size,
      energyLevel: pet.energyLevel,
      careLevel: pet.careLevel,
      location: pet.location,
      status: pet.status,
      vaccinated: pet.vaccinated,
      apartmentFriendly: pet.apartmentFriendly,
      description: pet.description,
    })
  }

  const handleEditSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editingPet || !editForm) return

    const ageMonths = Number(editForm.ageMonths)
    if (
      !editForm.name.trim() ||
      !editForm.breed.trim() ||
      !editForm.location.trim() ||
      !editForm.description.trim() ||
      !Number.isInteger(ageMonths) ||
      ageMonths < 0 ||
      ageMonths > 360
    ) {
      setPetActionError('Please complete all fields with a valid age (0–360 months).')
      return
    }

    setSavingEdit(true)
    setPetActionError('')

    try {
      await updatePet(editingPet.id, {
        name: editForm.name.trim(),
        breed: editForm.breed.trim(),
        ageMonths,
        size: editForm.size,
        energyLevel: editForm.energyLevel,
        careLevel: editForm.careLevel,
        location: editForm.location.trim(),
        status: editForm.status,
        vaccinated: editForm.vaccinated,
        apartmentFriendly: editForm.apartmentFriendly,
        description: editForm.description.trim(),
      })

      setEditingPet(null)
      setEditForm(null)
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const msg = err.response?.data?.message
        setPetActionError(
          Array.isArray(msg)
            ? msg.join('. ')
            : (msg ?? 'Unable to update pet.')
        )
      } else {
        setPetActionError('Unable to update pet.')
      }
    } finally {
      setSavingEdit(false)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!deletingPet) return

    setDeleting(true)
    setPetActionError('')

    try {
      await deletePet(deletingPet.id)
      setDeletingPet(null)
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const msg = err.response?.data?.message
        setPetActionError(
          Array.isArray(msg)
            ? msg.join('. ')
            : (msg ?? 'Unable to delete pet.')
        )
      } else {
        setPetActionError('Unable to delete pet.')
      }
    } finally {
      setDeleting(false)
    }
  }

  const handleReviewApplication = async (
    applicationId: string,
    status: 'Approved' | 'Rejected'
  ) => {
    setReviewingId(applicationId)
    setReviewError('')

    try {
      await updateStatus(applicationId, status)
      if (status === 'Approved') {
        await refreshPets()
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const msg = err.response?.data?.message
        setReviewError(
          Array.isArray(msg)
            ? msg.join('. ')
            : (msg ?? 'Unable to update application status.')
        )
      } else {
        setReviewError('Unable to update application status.')
      }
    } finally {
      setReviewingId(null)
    }
  }

  const stats = [
    {
      label: 'Total Pets',
      value: pets.length,
      icon: PawPrint,
    },
    {
      label: 'Applications',
      value: applications.length,
      icon: ClipboardList,
    },
    {
      label: 'Pending',
      value: applications.filter(
        (app) => app.status === 'Pending'
      ).length,
      icon: Clock,
    },
    {
      label: 'Approved',
      value: applications.filter(
        (app) => app.status === 'Approved'
      ).length,
      icon: CheckCircle,
    },
  ]

  return (
    <section className="min-h-[80vh] bg-page-bg">

      <div className="max-w-[1440px] mx-auto
        flex flex-col lg:flex-row gap-6 p-4 lg:p-8">

        {/* Sidebar */}
        <aside className="w-full lg:w-64 shrink-0
          bg-white border border-border
          rounded-2xl p-5">

          {/* Shelter Logo */}
          <div className="flex items-center gap-3 mb-8">

            <div className="bg-primary rounded-xl
              p-3 text-white">
              <PawPrint size={24} />
            </div>

            <div className="min-w-0">
              <h2 className="font-bold text-navy truncate">
                {user?.shelterName || 'Soul Pet'}
              </h2>

              <p className="text-xs text-muted">
                {user?.role === 'admin' ? 'Admin Portal' : 'Shelter Portal'}
              </p>
            </div>

          </div>

          {/* Sidebar Navigation */}
          <nav className="space-y-3">

            <a
              href="#dashboard"
              className="flex items-center gap-3
                bg-soft-blue text-primary-dark
                rounded-xl p-3 font-medium"
            >
              <LayoutDashboard size={20} />
              Dashboard
            </a>

            <a
              href="#manage-pets"
              className="flex items-center gap-3
                text-muted hover:bg-soft-blue
                rounded-xl p-3 transition-colors"
            >
              <PawPrint size={20} />
              Manage Pets
            </a>

            <Link
              to="/shelter/pets/add"
              className="flex items-center gap-3
                text-muted hover:bg-soft-blue
                hover:text-primary-dark
                rounded-xl p-3 transition-colors"
            >
              <PlusCircle size={20} />
              Add New Pet
            </Link>

            <a
              href="#applications"
              className="flex items-center gap-3
                text-muted hover:bg-soft-blue
                rounded-xl p-3 transition-colors"
            >
              <ClipboardList size={20} />
              Applications
            </a>

          </nav>

        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">

          {/* Dashboard Header */}
          <div id="dashboard" className="scroll-mt-28 mb-8">

            <h1 className="text-3xl md:text-4xl
              font-bold text-navy">
              Shelter Dashboard
            </h1>

            <p className="text-muted mt-2">
              Manage your pets and adoption requests.
            </p>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2
            xl:grid-cols-4 gap-4 mb-8">

            {stats.map((stat) => (

              <div
                key={stat.label}
                className="bg-white border border-border
                  rounded-2xl p-5"
              >

                <div className="w-11 h-11 bg-soft-blue
                  rounded-xl flex items-center
                  justify-center">

                  <stat.icon
                    size={22}
                    className="text-primary"
                  />

                </div>

                <h2 className="text-3xl font-bold
                  text-navy mt-4">
                  {stat.value}
                </h2>

                <p className="text-sm text-muted mt-1">
                  {stat.label}
                </p>

              </div>

            ))}

          </div>

          {/* Adoption Requests */}
          <div
            id="applications"
            className="bg-white border border-border
              rounded-2xl p-5 md:p-7 scroll-mt-28"
          >

            <h2 className="text-xl font-bold
              text-navy mb-6">
              Adoption Requests
            </h2>

            {reviewError && (
              <p role="alert" className="bg-red-50 text-red-600 rounded-xl p-3 text-sm mb-4">
                {reviewError}
              </p>
            )}

            <div className="space-y-5">

              {applications.map((application) => {

                const pet = pets.find(
                  (item) =>
                    String(item.id) === application.petId
                )

                return (
                  <article
                    key={application.id}
                    className="border border-border
                      rounded-2xl p-5"
                  >

                    <div className="flex flex-wrap
                      items-center gap-4">

                      {pet && (
                        <img
                          src={pet.image}
                          alt={pet.name}
                          className="w-20 h-20 rounded-xl
                            object-cover"
                        />
                      )}

                      <div className="flex-1">

                        <h3 className="font-bold text-navy">
                          {pet?.name ?? 'Unavailable Pet'}
                        </h3>

                        <p className="text-sm text-muted">
                          Applicant: {application.fullName}
                        </p>

                        <p className="text-sm text-muted">
                          {application.email}
                        </p>

                      </div>

                      <span className="bg-soft-blue
                        text-primary-dark rounded-full
                        px-4 py-2 text-sm">
                        {application.status}
                      </span>

                    </div>

                    {/* Applicant Information */}
                    <div className="bg-page-bg rounded-xl
                      p-4 mt-5 space-y-2 text-sm text-muted">

                      <p>Home: {application.homeType}</p>

                      <p>Experience: {application.experience}</p>

                      <p>Address: {application.city || application.address}</p>

                      <p>Reason: {application.reason}</p>

                    </div>

                    {/* Approve and Reject Buttons */}
                    {application.status === 'Pending' && (

                      <div className="flex flex-wrap
                        gap-3 mt-5">

                        <button
                          type="button"
                          disabled={reviewingId === application.id}
                          onClick={() =>
                            void handleReviewApplication(
                              application.id,
                              'Approved'
                            )
                          }
                          className="flex items-center gap-2
                            bg-green-50 text-green-700
                            hover:bg-green-100 disabled:opacity-60 rounded-xl
                            px-5 py-3 text-sm font-medium"
                        >
                          <CheckCircle size={18} />
                          {reviewingId === application.id ? 'Processing...' : 'Approve'}
                        </button>

                        <button
                          type="button"
                          disabled={reviewingId === application.id}
                          onClick={() =>
                            void handleReviewApplication(
                              application.id,
                              'Rejected'
                            )
                          }
                          className="flex items-center gap-2
                            bg-red-50 text-red-600
                            hover:bg-red-100 disabled:opacity-60 rounded-xl
                            px-5 py-3 text-sm font-medium"
                        >
                          <XCircle size={18} />
                          Reject
                        </button>

                      </div>

                    )}

                  </article>
                )
              })}

              {/* Empty Applications */}
              {applications.length === 0 && (

                <div className="py-12 text-center">

                  <ClipboardList
                    size={44}
                    className="text-primary mx-auto mb-4"
                  />

                  <h3 className="font-semibold text-navy">
                    No Adoption Requests
                  </h3>

                  <p className="text-sm text-muted mt-2">
                    New applications will appear here.
                  </p>

                </div>

              )}

            </div>

          </div>

          {/* Listed Pets */}
          <div
            id="manage-pets"
            className="bg-white border border-border
              rounded-2xl p-5 md:p-7 mt-7 scroll-mt-28"
          >

            <div className="flex flex-wrap items-center
              justify-between gap-4 mb-6">

              <h2 className="text-xl font-bold text-navy">
                Listed Pets
              </h2>

              <Link
                to="/shelter/pets/add"
                className="inline-flex items-center gap-2
                  bg-primary-dark hover:bg-primary
                  text-white rounded-full px-5 py-2.5
                  text-sm font-medium transition-colors"
              >
                <PlusCircle size={18} />
                Add New Pet
              </Link>

            </div>

            {petActionError && !editingPet && !deletingPet && (
              <p role="alert" className="bg-red-50 text-red-600 rounded-xl p-3 text-sm mb-4">
                {petActionError}
              </p>
            )}

            {/* Pet List */}
            <div className="grid grid-cols-1
              sm:grid-cols-2 xl:grid-cols-3 gap-4">

              {pets.map((pet) => (

                <div
                  key={pet.id}
                  className="border border-border
                    rounded-xl p-4 flex items-center gap-3"
                >

                  <img
                    src={pet.image}
                    alt={pet.name}
                    className="w-16 h-16 rounded-lg
                      object-cover shrink-0 bg-page-bg"
                  />

                  <div className="min-w-0 flex-1">

                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-navy truncate">
                        {pet.name}
                      </h3>

                      <span className="text-[11px] bg-soft-blue text-primary-dark px-2 py-0.5 rounded-full shrink-0">
                        {pet.status}
                      </span>
                    </div>

                    <p className="text-sm text-muted truncate">
                      {pet.breed}
                    </p>

                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(pet)}
                      aria-label={`Edit ${pet.name}`}
                      className="p-2 rounded-lg border border-border text-navy hover:bg-soft-blue transition-colors"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setPetActionError('')
                        setDeletingPet(pet)
                      }}
                      aria-label={`Delete ${pet.name}`}
                      className="p-2 rounded-lg border border-border text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                </div>

              ))}

            </div>

          </div>

        </main>

      </div>

      {/* Edit Pet Modal */}
      {editingPet && editForm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-pet-title"
          className="fixed inset-0 z-50 bg-navy/40 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-border rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 id="edit-pet-title" className="text-xl font-bold text-navy">
                Edit {editingPet.name}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setEditingPet(null)
                  setEditForm(null)
                }}
                aria-label="Close edit modal"
                className="p-1.5 rounded-lg text-muted hover:bg-page-bg"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-navy mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-navy mb-1">
                    Breed
                  </label>
                  <input
                    type="text"
                    value={editForm.breed}
                    onChange={(e) =>
                      setEditForm({ ...editForm, breed: e.target.value })
                    }
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-navy mb-1">
                    Age (months)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={360}
                    value={editForm.ageMonths}
                    onChange={(e) =>
                      setEditForm({ ...editForm, ageMonths: e.target.value })
                    }
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-navy mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm({ ...editForm, location: e.target.value })
                    }
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-navy mb-1">
                    Size
                  </label>
                  <select
                    value={editForm.size}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        size: e.target.value as Pet['size'],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-navy mb-1">
                    Status
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        status: e.target.value as Pet['status'],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Available">Available</option>
                    <option value="Pending">Pending</option>
                    <option value="Adopted">Adopted</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-navy mb-1">
                    Energy Level
                  </label>
                  <select
                    value={editForm.energyLevel}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        energyLevel: e.target.value as Pet['energyLevel'],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-navy mb-1">
                    Care Level
                  </label>
                  <select
                    value={editForm.careLevel}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        careLevel: e.target.value as Pet['careLevel'],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-navy">
                  <input
                    type="checkbox"
                    checked={editForm.vaccinated}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        vaccinated: e.target.checked,
                      })
                    }
                  />
                  Vaccinated
                </label>

                <label className="inline-flex items-center gap-2 text-sm text-navy">
                  <input
                    type="checkbox"
                    checked={editForm.apartmentFriendly}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        apartmentFriendly: e.target.checked,
                      })
                    }
                  />
                  Apartment Friendly
                </label>
              </div>

              <div>
                <label className="block text-xs font-medium text-navy mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({ ...editForm, description: e.target.value })
                  }
                  className={inputClass}
                  required
                />
              </div>

              {petActionError && (
                <p role="alert" className="bg-red-50 text-red-600 rounded-xl p-3 text-xs">
                  {petActionError}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingPet(null)
                    setEditForm(null)
                  }}
                  className="px-5 py-2.5 rounded-full border border-border text-sm font-medium text-navy hover:bg-page-bg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-5 py-2.5 rounded-full bg-primary-dark hover:bg-navy disabled:opacity-60 text-white text-sm font-medium"
                >
                  {savingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingPet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-pet-title"
          className="fixed inset-0 z-50 bg-navy/40 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-border rounded-2xl max-w-md w-full p-6">
            <h2 id="delete-pet-title" className="text-lg font-bold text-navy mb-2">
              Delete {deletingPet.name}?
            </h2>

            <p className="text-sm text-muted mb-5">
              This will permanently remove {deletingPet.name} from the platform.
            </p>

            {petActionError && (
              <p role="alert" className="bg-red-50 text-red-600 rounded-xl p-3 text-xs mb-4">
                {petActionError}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingPet(null)}
                className="px-5 py-2.5 rounded-full border border-border text-sm font-medium text-navy hover:bg-page-bg"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={handleDeleteConfirm}
                className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-medium"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  )
}

export default ShelterDashboardPage
