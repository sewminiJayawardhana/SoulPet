
import { Link } from 'react-router-dom'
import { Dog, Cat, ArrowRight } from 'lucide-react'

const categories = [
  {
    title: 'Adopt a Dog',
    description: 'Find a loyal and loving companion to share your adventures.',
    image: '/images/dog-category.jpg',
    path: '/pets?species=dog',
    icon: Dog,
    button: 'Explore Dogs',
  },
  {
    title: 'Adopt a Cat',
    description: 'Meet a gentle and affectionate friend for your forever home.',
    image: '/images/cat-category.jpg',
    path: '/pets?species=cat',
    icon: Cat,
    button: 'Explore Cats',
  },
]

const PetCategories = () => {
  return (
    <section className="bg-white py-16 lg:py-20">

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <span className="text-primary-dark text-sm font-semibold uppercase tracking-wider">
            Find Your Companion
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
            Meet Your New Best Friend
          </h2>

          <p className="text-muted max-w-xl mx-auto">
            Whether you love playful dogs or gentle cats,
            your perfect companion could be waiting here.
          </p>

        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {categories.map((category) => {
            const Icon = category.icon

            return (
              <article
                key={category.title}
                className="group bg-page-bg rounded-3xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
              >

                <div className="h-64 overflow-hidden">

                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />

                </div>

                <div className="p-7">

                  <div className="w-12 h-12 rounded-2xl bg-soft-blue flex items-center justify-center mb-4">
                    <Icon size={25} className="text-primary-dark" />
                  </div>

                  <h3 className="text-2xl font-bold text-navy mb-3">
                    {category.title}
                  </h3>

                  <p className="text-muted leading-relaxed mb-6">
                    {category.description}
                  </p>

                  <Link
                    to={category.path}
                    className="inline-flex items-center gap-2 text-primary-dark font-semibold hover:text-navy"
                  >
                    {category.button}
                    <ArrowRight size={19} />
                  </Link>

                </div>

              </article>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default PetCategories
