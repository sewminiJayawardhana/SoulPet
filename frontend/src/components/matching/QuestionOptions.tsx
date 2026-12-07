
import type { LucideIcon } from 'lucide-react'

interface QuestionOptionsProps<T> {
  title: string
  icon: LucideIcon
  value: T
  options: {
    label: string
    value: T
  }[]
  onChange: (value: T) => void
}

const QuestionOptions = <T,>({
  title,
  icon: Icon,
  value,
  options,
  onChange,
}: QuestionOptionsProps<T>) => {
  return (
    <div className="bg-page-bg rounded-2xl p-5">

      <h3 className="flex items-center gap-2 font-semibold text-navy mb-4">
        <Icon size={20} className="text-primary shrink-0" />
        {title}
      </h3>

      <div className="grid grid-cols-2 gap-3">

        {options.map((option) => (
          <button
            key={String(option.value)}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={`border rounded-xl px-3 py-3 text-sm transition-colors ${
              value === option.value
                ? 'bg-primary-dark text-white border-primary-dark'
                : 'bg-white text-navy border-border hover:bg-soft-blue'
            }`}
          >
            {option.label}
          </button>
        ))}

      </div>

    </div>
  )
}

export default QuestionOptions
