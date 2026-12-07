
import {
  Sparkles,
  CheckCircle2,
  Info,
} from 'lucide-react'

import PetCard from '../pets/PetCard'
import type { MatchResult } from '../../types/matching'

interface Props {
  result: MatchResult
}

const MatchCard = ({ result }: Props) => {
  return (
    <div className="bg-white border border-border rounded-3xl overflow-hidden shadow-sm">

      {/* Compatibility Score */}
      <div className="bg-soft-blue p-5">

        <div className="flex items-center justify-between gap-2 mb-3">

          <div className="flex items-center gap-2 text-primary-dark">
            <Sparkles size={20} />

            <span className="font-medium text-sm">
              Compatibility Score
            </span>
          </div>

          <span className="text-2xl font-bold text-primary-dark">
            {result.score}/100
          </span>

        </div>

        <div
          role="progressbar"
          aria-label="Compatibility score"
          aria-valuenow={result.score}
          aria-valuemin={0}
          aria-valuemax={100}
          className="w-full h-2 bg-white rounded-full overflow-hidden"
        >
          <div
            className="h-full bg-primary rounded-full"
            style={{ width: `${result.score}%` }}
          />
        </div>

      </div>

      {/* Reuse existing pet card */}
      <PetCard pet={result.pet} />

      {/* Matching Explanation */}
      <div className="p-5">

        <h3 className="font-semibold text-navy mb-3">
          Why You Match
        </h3>

        {result.reasons.length === 0 && (
          <p className="text-sm text-muted">
            Some of your preferences match this pet.
          </p>
        )}

        <div className="space-y-3">

          {result.reasons.map((reason) => (
            <div
              key={reason}
              className="flex items-start gap-2 text-sm text-muted"
            >
              <CheckCircle2
                size={17}
                className="text-primary shrink-0 mt-0.5"
              />
              {reason}
            </div>
          ))}

        </div>

        {result.concerns.length > 0 && (
          <div className="border-t border-border mt-5 pt-4">

            <h4 className="font-medium text-navy mb-3">
              Things to Consider
            </h4>

            {result.concerns.map((concern) => (
              <div
                key={concern}
                className="flex items-start gap-2 text-sm text-muted mb-2"
              >
                <Info
                  size={17}
                  className="text-amber-600 shrink-0 mt-0.5"
                />
                {concern}
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  )
}

export default MatchCard
