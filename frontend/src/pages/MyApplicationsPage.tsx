
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  PawPrint,
} from 'lucide-react'

import { pets } from '../data/pets'
import { useAdoption } from '../hooks/useAdoption'
import type { ApplicationStatus } from '../types/adoption'

type Filter = 'All' | ApplicationStatus

const statusStyles: Record<ApplicationStatus, string> = {
  Pending: 'bg-amber-50 text-amber-700',
  Approved: 'bg-green-50 text-green-700',
  Rejected: 'bg-red-50 text-red-600',
}

const MyApplicationsPage = () => {
  const { applications } = useAdoption()

  const [filter, setFilter] = useState<Filter>('All')

  const filters: Filter[] = [
    'All',
    'Pending',
    'Approved',
    'Rejected',
  ]

  const filteredApplications = applications
    .filter((application) =>
      filter === 'All'
        ? true
        : application.status === filter
    )
    .sort((a, b) =>
      b.submittedAt.localeCompare(a.submittedAt)
    )

  const stats = [
    {
      label: 'Total Applications',
      value: applications.length,
      icon: ClipboardList,
      color: 'text-primary',
    },
    {
      label: 'Pending',
      value: applications.filter(
        (app) => app.status === 'Pending'
      ).length,
      icon: Clock,
      color: 'text-amber-600',
    },
    {
      label: 'Approved',
      value: applications.filter(
        (app) => app.status === 'Approved'
      ).length,
      icon: CheckCircle,
      color: 'text-green-600',
    },
    {
      label: 'Rejected',
      value: applications.filter(
        (app) => app.status === 'Rejected'
      ).length,
      icon: XCircle,
      color: 'text-red-500',
    },
  ]

  return (
    <section className="min-h-[70vh] bg-page-bg py-12">

      <div className="max-w-6xl mx-auto px-4 sm:px-8">

        <div className="flex items-center gap-4 mb-9">

          <div className="w-14 h-14 shrink-0
            bg-soft-blue rounded-2xl flex items-center
            justify-center">

            <ClipboardList
              size={28}
              className="text-primary"
            />

          </div>

          <div>

            <h1 className="text-3xl md:text-4xl
              font-bold text-navy">
              My Applications
            </h1>

            <p className="text-muted mt-2">
              Track your adoption journey.
            </p>

          </div>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2
          lg:grid-cols-4 gap-4 mb-8">

          {stats.map((stat) => (

            <div
              key={stat.label}
              className="bg-white border border-border
                rounded-2xl p-5"
            >

              <stat.icon
                size={24}
                className={stat.color}
              />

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

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-7">

          {filters.map((item) => (

            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-full px-5 py-2.5
                text-sm font-medium transition-colors ${
                  filter === item
                    ? 'bg-primary-dark text-white'
                    : 'bg-white border border-border text-navy'
                }`}
            >
              {item}
            </button>

          ))}

        </div>

        {/* Applications */}
        <div className="space-y-5">

          {filteredApplications.map((application) => {

            const pet = pets.find(
              (item) =>
                String(item.id) === application.petId
            )

            return (
              <article
                key={application.id}
                className="bg-white border border-border
                  rounded-2xl p-5 sm:p-6"
              >

                <div className="flex flex-col
                  sm:flex-row sm:items-center gap-5">

                  {pet && (
                    <img
                      src={pet.image}
                      alt={pet.name}
                      className="w-24 h-24 rounded-xl
                        object-cover"
                    />
                  )}

                  <div className="flex-1 min-w-0">

                    <h2 className="text-xl font-bold text-navy">
                      {pet?.name ?? 'Unavailable Pet'}
                    </h2>

                    <p className="text-muted text-sm mt-1">
                      {pet?.breed}
                    </p>

                    <p className="text-muted text-sm mt-2">
                      Submitted:{' '}
                      {new Date(
                        application.submittedAt
                      ).toLocaleDateString('en-GB')}
                    </p>

                  </div>

                  <span
                    className={`self-start rounded-full
                      px-4 py-2 text-sm font-medium ${
                        statusStyles[application.status]
                      }`}
                  >
                    {application.status}
                  </span>

                </div>

                <div className="border-t border-border
                  mt-5 pt-4 flex flex-wrap items-center
                  justify-between gap-3">

                  <p className="text-xs text-muted">
                    Application #{application.id
                      .slice(0, 8).toUpperCase()}
                  </p>

                  {pet && (
                    <Link
                      to={`/pets/${pet.id}`}
                      className="inline-flex items-center
                        gap-2 text-primary-dark text-sm
                        font-medium"
                    >
                      View Pet Details
                      <ArrowRight size={17} />
                    </Link>
                  )}

                </div>

              </article>
            )
          })}

          {filteredApplications.length === 0 && (

            <div className="bg-white border border-border
              rounded-3xl p-10 md:p-16 text-center">

              <div className="w-24 h-24 bg-soft-blue
                rounded-full flex items-center
                justify-center mx-auto mb-6">

                <ClipboardList
                  size={42}
                  className="text-primary"
                />

              </div>

              <h2 className="text-2xl font-bold
                text-navy mb-3">
                No Applications Found
              </h2>

              <p className="text-muted mb-7">
                {filter === 'All'
                  ? 'Start your adoption journey by finding a pet you love.'
                  : `You have no ${filter.toLowerCase()} applications.`}
              </p>

              <Link
                to="/pets"
                className="inline-flex items-center gap-2
                  bg-primary-dark text-white rounded-full
                  px-7 py-3"
              >
                <PawPrint size={19} />
                Browse Pets
              </Link>

            </div>

          )}

        </div>

      </div>

    </section>
  )
}

export default MyApplicationsPage
