
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react'

import LifestyleStep from '../components/matching/LifestyleStep'
import PreferencesStep from '../components/matching/PreferencesStep'
import MatchingStepper from '../components/matching/MatchingStepper'

import {
  defaultLifestyle,
  defaultPreferences,
} from '../types/matching'

import type {
  Lifestyle,
  PetPreferences,
  MatchingProfile,
} from '../types/matching'

const FindMyPetPage = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const previousProfile =
    location.state?.profile as MatchingProfile | undefined

  const [step, setStep] = useState(1)

  const [lifestyle, setLifestyle] = useState<Lifestyle>(
    previousProfile?.lifestyle ?? defaultLifestyle
  )

  const [preferences, setPreferences] =
    useState<PetPreferences>(
      previousProfile?.preferences ?? defaultPreferences
    )

  const handleFindMatches = () => {
    const profile: MatchingProfile = {
      lifestyle,
      preferences,
    }

    navigate('/matching-results', {
      state: { profile },
    })
  }

  return (
    <section className="min-h-screen bg-page-bg py-12 lg:py-16 px-5">

      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">

        <div className="inline-flex items-center gap-2 bg-soft-blue text-primary-dark px-4 py-2 rounded-full text-sm mb-5">
          <Sparkles size={17} />
          Personalized Pet Matching
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-navy mb-4">
          Find Your Perfect Soul Pet
        </h1>

        <p className="text-muted leading-relaxed">
          Tell us about your home, daily routine and
          preferences to discover pets that may suit your lifestyle.
        </p>

      </div>

      {/* Questionnaire */}
      <div className="max-w-5xl mx-auto bg-white border border-border rounded-3xl p-5 md:p-10">

        <MatchingStepper currentStep={step} />

        {step === 1 && (
          <LifestyleStep
            data={lifestyle}
            onChange={setLifestyle}
          />
        )}

        {step === 2 && (
          <PreferencesStep
            data={preferences}
            onChange={setPreferences}
          />
        )}

        <div className="flex items-center justify-between gap-4 mt-8">

          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-2 border border-border rounded-full px-6 py-3 text-navy hover:bg-page-bg"
            >
              <ArrowLeft size={19} />
              Back
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={() =>
              step === 1
                ? setStep(2)
                : handleFindMatches()
            }
            className="flex items-center gap-2 bg-primary-dark hover:bg-navy text-white rounded-full px-6 py-3 font-medium"
          >
            {step === 1
              ? 'Next: Preferences'
              : 'Find My Matches'}

            {step === 1
              ? <ArrowRight size={20} />
              : <Sparkles size={20} />}
          </button>

        </div>

      </div>

    </section>
  )
}

export default FindMyPetPage
