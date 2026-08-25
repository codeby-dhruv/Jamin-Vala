interface IconProps {
  size?: number
  className?: string
}

function svgProps(size: number) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none' as const,
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
}

export function SearchIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.2-4.2" />
    </svg>
  )
}

export function HeartIcon({
  size = 20,
  filled = false,
  className,
}: IconProps & { filled?: boolean }) {
  return (
    <svg {...svgProps(size)} fill={filled ? 'currentColor' : 'none'} className={className}>
      <path d="M12 20.3 4.8 13a4.9 4.9 0 0 1 0-6.9 4.7 4.7 0 0 1 6.8 0l.4.4.4-.4a4.7 4.7 0 0 1 6.8 0 4.9 4.9 0 0 1 0 6.9L12 20.3Z" />
    </svg>
  )
}

export function BedIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5" />
      <path d="M3 18h18" />
      <path d="M6 11V7.5A1.5 1.5 0 0 1 7.5 6h3A1.5 1.5 0 0 1 12 7.5V11" />
    </svg>
  )
}

export function BathIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2z" />
      <path d="M6 12V5.5a1.8 1.8 0 0 1 3.6 0" />
      <path d="M7 19l-.8 1.8" />
      <path d="M17 19l.8 1.8" />
    </svg>
  )
}

export function AreaIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 4v3" />
      <path d="M12 4v5" />
      <path d="M16 4v3" />
      <path d="M4 14h3" />
    </svg>
  )
}

export function LocationIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="M12 21.5S5.5 15.6 5.5 10.7a6.5 6.5 0 1 1 13 0c0 4.9-6.5 10.8-6.5 10.8z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </svg>
  )
}

export function HomeTabIcon({ size = 22, filled = false, className }: IconProps & { filled?: boolean }) {
  if (filled) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
        <path d="M11.4 3.3a1 1 0 0 1 1.2 0l7.4 5.9a1 1 0 0 1 .4.8V20a1.4 1.4 0 0 1-1.4 1.4h-4.2a.6.6 0 0 1-.6-.6v-4.6a.6.6 0 0 0-.6-.6h-3.2a.6.6 0 0 0-.6.6v4.6a.6.6 0 0 1-.6.6H5a1.4 1.4 0 0 1-1.4-1.4V10a1 1 0 0 1 .4-.8l7.4-5.9z" />
      </svg>
    )
  }
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="m4 11 8-7.2L20 11" />
      <path d="M6.2 9.6V20h11.6V9.6" />
      <path d="M10 20v-5h4v5" />
    </svg>
  )
}

export function SearchTabIcon({
  size = 22,
  filled = false,
  className,
}: IconProps & { filled?: boolean }) {
  if (filled) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
        <circle cx="11" cy="11" r="7.5" fill="currentColor" />
        <path d="m20.8 20.8-4.5-4.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg {...svgProps(size)} strokeWidth={2} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.2-4.2" />
    </svg>
  )
}

export function UserTabIcon({
  size = 22,
  filled = false,
  className,
}: IconProps & { filled?: boolean }) {
  if (filled) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
        <circle cx="12" cy="7.6" r="4" />
        <path d="M4.6 20.2a7.5 7.5 0 0 1 14.8 0 .9.9 0 0 1-.9 1H5.5a.9.9 0 0 1-.9-1z" />
      </svg>
    )
  }
  return (
    <svg {...svgProps(size)} className={className}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20a7.2 7.2 0 0 1 14 0" />
    </svg>
  )
}

export function PlusIcon({ size = 22, className }: IconProps) {
  return (
    <svg {...svgProps(size)} strokeWidth={2.2} className={className}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  )
}

export function MenuIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...svgProps(size)} strokeWidth={2} className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </svg>
  )
}

export function BellIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="M18 9.5a6 6 0 1 0-12 0c0 5-2 5.8-2 5.8h16s-2-.8-2-5.8z" />
      <path d="M10 19a2.2 2.2 0 0 0 4 0" />
    </svg>
  )
}

export function ChevronDownIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...svgProps(size)} strokeWidth={2} className={className}>
      <path d="m6 9.5 6 6 6-6" />
    </svg>
  )
}

export function ArrowUpRightIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...svgProps(size)} strokeWidth={2.2} className={className}>
      <path d="M7.5 16.5 16.5 7.5" />
      <path d="M9 7.5h7.5V15" />
    </svg>
  )
}

export function BookmarkIcon({
  size = 18,
  filled = false,
  className,
}: IconProps & { filled?: boolean }) {
  return (
    <svg {...svgProps(size)} fill={filled ? 'currentColor' : 'none'} className={className}>
      <path d="M6.5 4h11A.5.5 0 0 1 18 4.5V20l-6-3.6L6 20V4.5A.5.5 0 0 1 6.5 4z" />
    </svg>
  )
}

export function ChevronLeftIcon({ size = 22, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />
    </svg>
  )
}

export function CloseIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  )
}

export function SlidersIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="M4 7h10" />
      <path d="M18 7h2" />
      <circle cx="16" cy="7" r="2" />
      <path d="M4 17h2" />
      <path d="M10 17h10" />
      <circle cx="8" cy="17" r="2" />
    </svg>
  )
}

export function PhoneIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="M5.5 4h3l1.7 4.3-2 1.6a12.5 12.5 0 0 0 5.9 5.9l1.6-2L20 15.5v3a1.8 1.8 0 0 1-1.9 1.8A15.3 15.3 0 0 1 3.7 5.9 1.8 1.8 0 0 1 5.5 4z" />
    </svg>
  )
}

export function ChatIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <path d="M21 11.6a8.3 8.3 0 0 1-8.5 8.1c-1.4 0-2.7-.3-3.9-.9L3 20l1.2-4.4a8 8 0 0 1-.7-4A8.3 8.3 0 0 1 12.5 3.5 8.3 8.3 0 0 1 21 11.6z" />
    </svg>
  )
}

export function ShareIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <circle cx="6" cy="12" r="2.4" />
      <circle cx="17.5" cy="5.5" r="2.4" />
      <circle cx="17.5" cy="18.5" r="2.4" />
      <path d="m8.2 10.8 7.1-4" />
      <path d="m8.2 13.2 7.1 4" />
    </svg>
  )
}

export function CheckIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...svgProps(size)} strokeWidth={2.4} className={className}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export function PlayBadgeIcon({ size = 40, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className={className}>
      <circle cx="12" cy="12" r="10" fill="rgba(15,23,42,.55)" stroke="#fff" strokeWidth="1.4" />
      <path d="M10 8.2v7.6l6-3.8-6-3.8z" fill="#fff" />
    </svg>
  )
}

export function PhotoIcon({ size = 28, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m4.5 17 4.6-4.4a1.6 1.6 0 0 1 2.2 0l5.4 5.2" />
      <path d="m14.6 15.4 1.6-1.5a1.6 1.6 0 0 1 2.2 0l2 1.9" />
    </svg>
  )
}

export function VideoTabIcon({ size = 22, className }: IconProps) {
  return (
    <svg {...svgProps(size)} className={className}>
      <rect x="3" y="6" width="12.5" height="12" rx="2.5" />
      <path d="m15.5 10.5 5.5-3v9l-5.5-3" />
    </svg>
  )
}

export function StarIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3L2.8 9.5l6.4-.8L12 2.8z" />
    </svg>
  )
}

export function DotsIcon({ size = 18, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <circle cx="12" cy="5.5" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="12" cy="18.5" r="1.7" />
    </svg>
  )
}

export function TagIcon({ size = 14, className }: IconProps) {
  return (
    <svg {...svgProps(size)} strokeWidth={1.6} className={className}>
      <path d="M4 4h6.6a2 2 0 0 1 1.4.6l7 7a2 2 0 0 1 0 2.8l-4.6 4.6a2 2 0 0 1-2.8 0l-7-7A2 2 0 0 1 4 10.6V4z" />
      <circle cx="8.6" cy="8.6" r="1.4" />
    </svg>
  )
}
