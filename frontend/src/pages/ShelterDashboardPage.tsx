
import { Link } from 'react-router-dom'

import {
  PawPrint,
  ClipboardList,
  Clock,
  CheckCircle,
  LayoutDashboard,
  XCircle,
  PlusCircle,
} from 'lucide-react'

import { usePets } from '../context/PetContext' // NEW
import { useAdoption } from '../hooks/useAdoption'

const ShelterDashboardPage = () => {
  const { applications, updateStatus } = useAdoption()
  const { pets } = usePets() // NEW: Get pets from shared context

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

            <div>
              <h2 className="font-bold text-navy">
                Soul Pet
              </h2>

              <p className="text-xs text-muted">
                Shelter Portal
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

            {/* Step 6.2 - Add New Pet Navigation */}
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

            <p className="text-xs text-muted mt-2">
              Development preview — not a secured shelter account.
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

                      <p>City: {application.city}</p>

                      <p>Reason: {application.reason}</p>

                    </div>

                    {/* Approve and Reject Buttons */}
                    {application.status === 'Pending' && (

                      <div className="flex flex-wrap
                        gap-3 mt-5">

                        <button
                          type="button"
                          onClick={() =>
                            updateStatus(
                              application.id,
                              'Approved'
                            )
                          }
                          className="flex items-center gap-2
                            bg-green-50 text-green-700
                            hover:bg-green-100 rounded-xl
                            px-5 py-3 text-sm font-medium"
                        >
                          <CheckCircle size={18} />
                          Approve
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            updateStatus(
                              application.id,
                              'Rejected'
                            )
                          }
                          className="flex items-center gap-2
                            bg-red-50 text-red-600
                            hover:bg-red-100 rounded-xl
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

            {/* Step 6.3 - Updated Listed Pets Header */}
            <div className="flex flex-wrap items-center
              justify-between gap-4 mb-6">

              <h2 className="text-xl font-bold text-navy">
                Listed Pets
              </h2>

              <Link
                to="/shelter/pets/add"
                className="inline-flex items-center gap-2
                  bg-primary-dark hover:bg-primary
                  text-white rounded-full px-5 py-3
                  text-sm font-medium transition-colors"
              >
                <PlusCircle size={19} />
                Add New Pet
              </Link>

            </div>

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
                      object-cover shrink-0"
                  />

                  <div className="min-w-0">

                    <h3 className="font-bold text-navy">
                      {pet.name}
                    </h3>

                    <p className="text-sm text-muted">
                      {pet.breed}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </main>

      </div>

    </section>
  )
}

export default ShelterDashboardPage
