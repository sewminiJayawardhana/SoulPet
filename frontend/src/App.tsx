
import { PawPrint, Heart, ArrowRight } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-page-bg p-6">

      <div className="bg-white rounded-3xl border border-border shadow-sm p-10 max-w-lg w-full text-center">

        <div className="w-24 h-24 bg-soft-blue rounded-3xl flex items-center justify-center mx-auto mb-6">
          <PawPrint size={48} className="text-primary" />
        </div>

        <h1 className="text-5xl font-bold text-navy mb-4">
          Soul Pet
        </h1>

        <p className="text-xl font-medium text-primary mb-4">
          Find a companion. Change a life.
        </p>

        <p className="text-muted leading-relaxed mb-8">
          Discover loving dogs and cats waiting for
          their forever homes.
        </p>

        <button className="inline-flex items-center gap-3 bg-primary-dark hover:bg-navy text-white px-8 py-3 rounded-full transition-colors">
          <Heart size={20} />
          Explore Pets
          <ArrowRight size={18} />
        </button>

      </div>

    </main>
  )
}

export default App
