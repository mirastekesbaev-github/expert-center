import type { SVGProps } from 'react'

export type IconProps = SVGProps<SVGSVGElement> & { size?: number }

export const iconBase = (size: number, viewBox: number) => ({
  width: size,
  height: size,
  viewBox: `0 0 ${viewBox} ${viewBox}`,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export function ArrowRight({ size = 16, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 16)} {...props}>
      <path d="M1.5 8h13M10 3.5 14.5 8 10 12.5" />
    </svg>
  )
}

export function ArrowLeft({ size = 16, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 16)} {...props}>
      <path d="M14.5 8h-13M6 3.5 1.5 8 6 12.5" />
    </svg>
  )
}

export function ChevronDown({ size = 24, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function Globe({ size = 18, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M3 12h18" />
    </svg>
  )
}

export function Menu({ size = 24, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function Close({ size = 24, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function WhatsApp({ size = 24, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <path d="M4.5 19.5 5.6 16.1C4.9 14.9 4.5 13.5 4.5 12a7.5 7.5 0 1 1 7.5 7.5c-1.4 0-2.7-.4-3.9-1L4.5 19.5Z" />
      <path d="M9.5 9.25c0 2.55 2.2 5 5 5.25l.75-1.1-1.35-.8-.7.7c-1-.4-1.9-1.3-2.3-2.3l.7-.7-.8-1.4-1.3.35Z" />
    </svg>
  )
}

export function Telegram({ size = 24, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <path d="M19.5 5 4.5 11l5 2 2 6 3-4 3.5 2.5L19.5 5Z" />
      <path d="M9.5 13 19.5 5" />
    </svg>
  )
}

export function Instagram({ size = 24, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="4.25" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="16.4" cy="7.6" r=".6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MapPin({ size = 24, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <path d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11Z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  )
}

export function Phone({ size = 20, ...props }: IconProps) {
  return (
    <svg {...iconBase(size, 24)} {...props}>
      <path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 5.1 5.1l1.4-2.3L19 14.5V18a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  )
}
