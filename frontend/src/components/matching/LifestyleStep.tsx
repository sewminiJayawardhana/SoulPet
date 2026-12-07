
import {
  House,
  Award,
  Users,
  PawPrint,
  Clock,
} from 'lucide-react'

import QuestionOptions from './QuestionOptions'
import type { Lifestyle } from '../../types/matching'

interface Props {
  data: Lifestyle
  onChange: (data: Lifestyle) => void
}

const LifestyleStep = ({ data, onChange }: Props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <QuestionOptions<Lifestyle['homeType']>
        title="What type of home do you live in?"
        icon={House}
        value={data.homeType}
        options={[
          { label: 'Apartment', value: 'apartment' },
          { label: 'House', value: 'house' },
          { label: 'House with garden', value: 'garden' },
        ]}
        onChange={(homeType) =>
          onChange({ ...data, homeType })
        }
      />

      <QuestionOptions<Lifestyle['experience']>
        title="Previous pet care experience?"
        icon={Award}
        value={data.experience}
        options={[
          { label: 'Beginner', value: 'beginner' },
          { label: 'Experienced', value: 'experienced' },
        ]}
        onChange={(experience) =>
          onChange({ ...data, experience })
        }
      />

      <QuestionOptions<boolean>
        title="Do you have children at home?"
        icon={Users}
        value={data.hasChildren}
        options={[
          { label: 'Yes', value: true },
          { label: 'No', value: false },
        ]}
        onChange={(hasChildren) =>
          onChange({ ...data, hasChildren })
        }
      />

      <QuestionOptions<Lifestyle['existingPets']>
        title="Do you have other pets at home?"
        icon={PawPrint}
        value={data.existingPets}
        options={[
          { label: 'None', value: 'none' },
          { label: 'Dogs', value: 'dogs' },
          { label: 'Cats', value: 'cats' },
          { label: 'Both', value: 'both' },
        ]}
        onChange={(existingPets) =>
          onChange({ ...data, existingPets })
        }
      />

      <div className="md:col-span-2">

        <QuestionOptions<Lifestyle['dailyTime']>
          title="Daily time available for pet care?"
          icon={Clock}
          value={data.dailyTime}
          options={[
            { label: 'Under 1 hour', value: 'under1' },
            { label: '1–2 hours', value: '1-2' },
            { label: '2–3 hours', value: '2-3' },
            { label: '3+ hours', value: '3+' },
          ]}
          onChange={(dailyTime) =>
            onChange({ ...data, dailyTime })
          }
        />

      </div>

    </div>
  )
}

export default LifestyleStep
