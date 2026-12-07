
import {
  PawPrint,
  Ruler,
  CalendarDays,
  Zap,
  HeartPulse,
} from 'lucide-react'

import QuestionOptions from './QuestionOptions'
import type { PetPreferences } from '../../types/matching'

interface Props {
  data: PetPreferences
  onChange: (data: PetPreferences) => void
}

const PreferencesStep = ({ data, onChange }: Props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <QuestionOptions<PetPreferences['species']>
        title="Which pet would you prefer?"
        icon={PawPrint}
        value={data.species}
        options={[
          { label: 'Any Pet', value: 'any' },
          { label: 'Dog', value: 'dog' },
          { label: 'Cat', value: 'cat' },
        ]}
        onChange={(species) =>
          onChange({ ...data, species })
        }
      />

      <QuestionOptions<PetPreferences['size']>
        title="Preferred pet size?"
        icon={Ruler}
        value={data.size}
        options={[
          { label: 'Any Size', value: 'any' },
          { label: 'Small', value: 'Small' },
          { label: 'Medium', value: 'Medium' },
          { label: 'Large', value: 'Large' },
        ]}
        onChange={(size) =>
          onChange({ ...data, size })
        }
      />

      <QuestionOptions<PetPreferences['ageGroup']>
        title="Preferred age group?"
        icon={CalendarDays}
        value={data.ageGroup}
        options={[
          { label: 'Any Age', value: 'any' },
          { label: 'Young', value: 'young' },
          { label: 'Adult', value: 'adult' },
          { label: 'Senior', value: 'senior' },
        ]}
        onChange={(ageGroup) =>
          onChange({ ...data, ageGroup })
        }
      />

      <QuestionOptions<PetPreferences['energyLevel']>
        title="Preferred energy level?"
        icon={Zap}
        value={data.energyLevel}
        options={[
          { label: 'Any Level', value: 'any' },
          { label: 'Low', value: 'Low' },
          { label: 'Medium', value: 'Medium' },
          { label: 'High', value: 'High' },
        ]}
        onChange={(energyLevel) =>
          onChange({ ...data, energyLevel })
        }
      />

      <div className="md:col-span-2">

        <QuestionOptions<PetPreferences['careLevel']>
          title="Preferred pet care level?"
          icon={HeartPulse}
          value={data.careLevel}
          options={[
            { label: 'Any Level', value: 'any' },
            { label: 'Low', value: 'Low' },
            { label: 'Medium', value: 'Medium' },
            { label: 'High', value: 'High' },
          ]}
          onChange={(careLevel) =>
            onChange({ ...data, careLevel })
          }
        />

      </div>

    </div>
  )
}

export default PreferencesStep
