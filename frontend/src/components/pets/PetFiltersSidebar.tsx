
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import FilterOptions from './FilterOptions'
import type { PetFilters } from '../../types/filters'

interface Props {
  filters: PetFilters
  onChange: (filters: PetFilters) => void
  onReset: () => void
}

const PetFiltersSidebar = ({
  filters,
  onChange,
  onReset,
}: Props) => {
  return (
    <aside className="bg-white border border-border rounded-3xl p-6 space-y-7">

      {/* Filter Header */}
      <div className="flex items-center justify-between gap-3">

        <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
          <SlidersHorizontal size={19} />
          Filter Pets
        </h2>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 text-primary-dark text-sm hover:text-navy"
        >
          <RotateCcw size={16} />
          Reset
        </button>

      </div>

      {/* Species Filter */}
      <FilterOptions<PetFilters['species']>
        title="Pet Type"
        columns={3}
        value={filters.species}
        options={[
          { label: 'All', value: 'all' },
          { label: 'Dogs', value: 'dog' },
          { label: 'Cats', value: 'cat' },
        ]}
        onChange={(species) =>
          onChange({ ...filters, species })
        }
      />

      {/* Size Filter */}
      <FilterOptions<PetFilters['size']>
        title="Size"
        value={filters.size}
        options={[
          { label: 'Any Size', value: 'all' },
          { label: 'Small', value: 'Small' },
          { label: 'Medium', value: 'Medium' },
          { label: 'Large', value: 'Large' },
        ]}
        onChange={(size) =>
          onChange({ ...filters, size })
        }
      />

      {/* Energy Filter */}
      <FilterOptions<PetFilters['energyLevel']>
        title="Energy Level"
        value={filters.energyLevel}
        options={[
          { label: 'Any', value: 'all' },
          { label: 'Low', value: 'Low' },
          { label: 'Medium', value: 'Medium' },
          { label: 'High', value: 'High' },
        ]}
        onChange={(energyLevel) =>
          onChange({ ...filters, energyLevel })
        }
      />

      {/* Age Filter */}
      <div>
        <label
          htmlFor="age-group"
          className="block font-medium text-navy mb-3"
        >
          Age Group
        </label>

        <select
          id="age-group"
          value={filters.ageGroup}
          onChange={(event) =>
            onChange({
              ...filters,
              ageGroup: event.target.value as PetFilters['ageGroup'],
            })
          }
          className="w-full bg-white border border-border rounded-xl px-4 py-3 text-sm text-navy outline-none focus:border-primary"
        >
          <option value="all">All Ages</option>
          <option value="young">Young (Under 1 year)</option>
          <option value="adult">Adult (1–6 years)</option>
          <option value="senior">Senior (7+ years)</option>
        </select>
      </div>

      <div className="border-t border-border pt-5">

        <label className="flex items-center gap-3 text-sm text-navy cursor-pointer">
          <input
            type="checkbox"
            checked={filters.apartmentFriendly}
            onChange={(event) =>
              onChange({
                ...filters,
                apartmentFriendly: event.target.checked,
              })
            }
            className="w-4 h-4 accent-primary"
          />

          Apartment Friendly
        </label>

      </div>

    </aside>
  )
}

export default PetFiltersSidebar
