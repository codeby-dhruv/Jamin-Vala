import type { ReactNode } from 'react'

interface ChipRowProps {
  options: { value: string; label: string }[]
  activeValue: string
  onSelect: (value: string) => void
}

export function ChipRow({ options, activeValue, onSelect }: ChipRowProps) {
  return (
    <div className="chip-row" role="tablist">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={option.value === activeValue}
          className={`chip${option.value === activeValue ? ' chip-active' : ''}`}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="section-header">
      <div>
        <h2>{title}</h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
