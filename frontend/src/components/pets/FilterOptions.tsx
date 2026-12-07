interface FilterOptionsProps<T extends string> {
  title: string
  options: { label: string; value: T }[]
  value: T
  onChange: (value: T) => void
  columns?: number
}

const FilterOptions = <T extends string>({
  title,
  options,
  value,
  onChange,
  columns = 2,
}: FilterOptionsProps<T>) => {
  return (
    <div>
      <h3 className="font-medium text-navy mb-3">
        {title}
      </h3>

      <div
        className={`grid gap-2 ${
          columns === 3 ? 'grid-cols-3' : 'grid-cols-2'
        }`}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={`rounded-xl py-2.5 px-2 text-sm border transition-colors ${
              value === option.value
                ? 'bg-primary-dark text-white border-primary-dark'
                : 'bg-page-bg text-navy border-border hover:bg-soft-blue'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FilterOptions