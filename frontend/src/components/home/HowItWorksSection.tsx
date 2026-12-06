
import { Link } from 'react-router-dom'
import {
  ClipboardList,
  Sparkles,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Tell Us About You',
    description:
      'Answer a few simple questions about your lifestyle, home and pet care preferences.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Find Your Match',
    description:
      'Our intelligent matching system recommends pets that may suit your lifestyle.',
  },
  {
    number: '03',
    icon: HeartHandshake,
    title: 'Apply to Adopt',
    description:
      'Explore your recommended pets and submit an adoption request to the shelter.',
  },
]

const HowItWorksSection = () => {
  return (
    <section className="bg-page-bg py-16 lg:py-20">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

        <div className="text-center mb-12">

          <span className="text-primary-dark font-semibold text-sm uppercase tracking-wider">
            Simple Adoption Process
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
            How Soul Pet Works
          </h2>

          <p className="text-muted">
            Three simple steps towards finding your forever friend.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {steps.map((step) => {
            const Icon = step.icon

            return (
              <article
                key={step.number}
                className="relative bg-white rounded-3xl border border-border p-8 text-center hover:shadow-md transition-shadow"
              >

                <span className="absolute top-5 right-6 text-3xl font-bold text-soft-blue">
                  {step.number}
                </span>

                <div className="w-20 h-20 bg-soft-blue rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Icon size={34} className="text-primary-dark" />
                </div>

                <h3 className="text-xl font-semibold text-navy mb-4">
                  {step.title}
                </h3>

                <p className="text-muted leading-relaxed text-sm">
                  {step.description}
                </p>

              </article>
            )
          })}

        </div>

        <div className="text-center mt-10">

          <Link
            to="/find-my-pet"
            className="inline-flex items-center gap-3 bg-primary-dark hover:bg-navy text-white px-8 py-4 rounded-full font-medium transition-colors"
          >
            Find My Soul Pet
            <ArrowRight size={20} />
          </Link>

        </div>

      </div>

    </section>
  )
}

export default HowItWorksSection
