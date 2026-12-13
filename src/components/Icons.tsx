import type { SVGProps } from 'react'
import type { AdvantageIcon } from '../content'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = (size: number, viewBox: number) => ({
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
    <svg {...base(size, 16)} {...props}>
      <path d="M1.5 8h13M10 3.5 14.5 8 10 12.5" />
    </svg>
  )
}

export function ArrowLeft({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size, 16)} {...props}>
      <path d="M14.5 8h-13M6 3.5 1.5 8 6 12.5" />
    </svg>
  )
}

export function ChevronDown({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size, 24)} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function Globe({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size, 24)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M3 12h18" />
    </svg>
  )
}

export function Menu({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size, 24)} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function Close({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size, 24)} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function WhatsApp({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size, 24)} {...props}>
      <path d="M4.5 19.5 5.6 16.1C4.9 14.9 4.5 13.5 4.5 12a7.5 7.5 0 1 1 7.5 7.5c-1.4 0-2.7-.4-3.9-1L4.5 19.5Z" />
      <path d="M9.5 9.25c0 2.55 2.2 5 5 5.25l.75-1.1-1.35-.8-.7.7c-1-.4-1.9-1.3-2.3-2.3l.7-.7-.8-1.4-1.3.35Z" />
    </svg>
  )
}

export function Telegram({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size, 24)} {...props}>
      <path d="M19.5 5 4.5 11l5 2 2 6 3-4 3.5 2.5L19.5 5Z" />
      <path d="M9.5 13 19.5 5" />
    </svg>
  )
}

export function Instagram({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size, 24)} {...props}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="4.25" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="16.4" cy="7.6" r=".6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MapPin({ size = 24, ...props }: IconProps) {
  return (
    <svg {...base(size, 24)} {...props}>
      <path d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11Z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  )
}

const advantagePaths: Record<AdvantageIcon, string[]> = {
  diagnostics: [
    'M20.125 12.25a7.875 7.875 0 1 1-15.75 0 7.875 7.875 0 0 1 15.75 0Z',
    'm18.083 18.083 5.834 5.834',
    'M7.875 12.542h1.75l1.458-2.917 2.334 5.542 1.458-2.625h1.75',
  ],
  masters: [
    'M18.375 9.333a4.375 4.375 0 1 1-8.75 0 4.375 4.375 0 0 1 8.75 0Z',
    'M5.542 23.625c0-4.258 3.791-7 8.458-7s8.458 2.742 8.458 7',
  ],
  delivery: [
    'M16.333 18.958V7.292H3.208v11.666h2.334',
    'M16.333 10.792h4.375l4.084 4.083v4.083h-2.334',
    'M10.792 18.958H17.5',
    'M10.5 19.542a2.333 2.333 0 1 1-4.667 0 2.333 2.333 0 0 1 4.667 0Z',
    'M22.167 19.542a2.333 2.333 0 1 1-4.667 0 2.333 2.333 0 0 1 4.667 0Z',
  ],
  warranty: [
    'm14 3.208 8.458 3.5v6.125c0 5.367-3.558 9.8-8.458 11.959-4.9-2.159-8.458-6.592-8.458-11.959V6.708L14 3.208Z',
    'm10.208 14 2.625 2.625 4.959-4.958',
  ],
  parts: [
    'M4.375 8.75 14 3.792l9.625 4.958v10.5L14 24.208 4.375 19.25V8.75Z',
    'M4.375 8.75 14 13.708l9.625-4.958',
    'M14 13.708v10.5',
    'm9.217 6.3 9.566 4.9',
  ],
  payment: [
    'M5.542 7.292h16.916c1.289 0 2.334 1.044 2.334 2.333v8.75c0 1.289-1.045 2.333-2.334 2.333H5.542a2.333 2.333 0 0 1-2.334-2.333v-8.75c0-1.289 1.045-2.333 2.334-2.333Z',
    'M16.917 14a2.917 2.917 0 1 1-5.834 0 2.917 2.917 0 0 1 5.834 0Z',
    'M7 11.375v5.25',
    'M21 11.375v5.25',
  ],
}

export function AdvantageGlyph({ name, size = 28, ...props }: IconProps & { name: AdvantageIcon }) {
  return (
    <svg {...base(size, 28)} {...props}>
      {advantagePaths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
