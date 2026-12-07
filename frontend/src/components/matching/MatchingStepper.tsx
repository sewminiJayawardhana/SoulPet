
import { Check } from 'lucide-react'

interface Props {
  currentStep: number
}

const MatchingStepper = ({ currentStep }: Props) => {
  const steps = [
    'Your Lifestyle',
    'Preferences',
    'Get Matches',
  ]

  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 mb-10">

      {steps.map((step, index) => {
        const number = index + 1

        return (
          <div
            key={step}
            className="flex items-center gap-2 md:gap-4"
          >

            {index > 0 && (
              <div className="w-4 md:w-12 h-0.5 bg-border" />
            )}

            <div
              className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center font-semibold ${
                currentStep >= number
                  ? 'bg-primary-dark text-white'
                  : 'bg-soft-blue text-muted'
              }`}
            >
              {currentStep > number
                ? <Check size={18} />
                : number}
            </div>

            <span
              className={`hidden sm:block text-sm font-medium ${
                currentStep === number
                  ? 'text-primary-dark'
                  : 'text-muted'
              }`}
            >
              {step}
            </span>

          </div>
        )
      })}

    </div>
  )
}

export default MatchingStepper
