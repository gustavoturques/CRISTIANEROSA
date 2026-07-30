/**
 * Ícones de linha minimalistas, desenhados em SVG inline para evitar
 * dependências externas e manter o bundle pequeno.
 * Todos herdam a cor do texto e recebem className.
 */

interface IconProps {
  className?: string
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

function Svg({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export const ArrowRight = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M4 12h15M13 6l6 6-6 6" />
  </Svg>
)

export const ChevronDown = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M6 9.5l6 6 6-6" />
  </Svg>
)

export const Calendar = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect {...stroke} x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path {...stroke} d="M3.5 10h17M8 3v4M16 3v4" />
  </Svg>
)

export const Sparkle = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M12 3.5l1.9 5.1a2 2 0 001.2 1.2l5.1 1.9-5.1 1.9a2 2 0 00-1.2 1.2L12 20l-1.9-5.2a2 2 0 00-1.2-1.2L3.8 11.7l5.1-1.9a2 2 0 001.2-1.2L12 3.5z" />
  </Svg>
)

export const Play = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle {...stroke} cx="12" cy="12" r="8.5" />
    <path {...stroke} d="M10.3 9.2l5 2.8-5 2.8V9.2z" />
  </Svg>
)

export const Chat = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M20.5 11.8c0 4-3.8 7.2-8.5 7.2a9.9 9.9 0 01-2.9-.4L4.5 20l1.2-3.3a6.8 6.8 0 01-2.2-4.9c0-4 3.8-7.3 8.5-7.3s8.5 3.3 8.5 7.3z" />
  </Svg>
)

export const Home = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 19v-8.5z" />
    <path {...stroke} d="M9.5 20.5v-6h5v6" />
  </Svg>
)

export const MapPin = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M12 21s7-5.6 7-10.6A7 7 0 005 10.4C5 15.4 12 21 12 21z" />
    <circle {...stroke} cx="12" cy="10.3" r="2.6" />
  </Svg>
)

export const Document = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M6 3.5h7.5L18.5 8v12.5H6V3.5z" />
    <path {...stroke} d="M13.2 3.6V8.3h4.9M9 12.5h6M9 16h4" />
  </Svg>
)

export const Gallery = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect {...stroke} x="3.5" y="5" width="17" height="14" rx="2.5" />
    <path {...stroke} d="M3.7 16l4.6-4.3 3.4 3.1 3-2.7 5.1 4.5" />
    <circle {...stroke} cx="9" cy="9.5" r="1.3" />
  </Svg>
)

export const Mentorship = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle {...stroke} cx="9" cy="8.5" r="3.2" />
    <path {...stroke} d="M3.5 20c0-3.2 2.5-5.5 5.5-5.5s5.5 2.3 5.5 5.5" />
    <path {...stroke} d="M16.5 6.5h4M18.5 4.5v4" />
  </Svg>
)

export const WhatsApp = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5 0-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5 4.4.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.3z"
    />
    <path
      fill="currentColor"
      d="M12 2.2A9.8 9.8 0 003.5 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1012 2.2zm0 17.8c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1120.1 12 8.1 8.1 0 0112 20z"
    />
  </svg>
)

export const Instagram = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect {...stroke} x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle {...stroke} cx="12" cy="12" r="3.8" />
    <circle fill="currentColor" cx="16.9" cy="7.1" r="1" />
  </Svg>
)

export const Mail = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect {...stroke} x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path {...stroke} d="M3.6 7l8.4 6 8.4-6" />
  </Svg>
)

export const Phone = ({ className }: IconProps) => (
  <Svg className={className}>
    <path
      {...stroke}
      d="M6.5 3.5h2.2l1.6 4-2 1.4a11 11 0 005 5l1.4-2 4 1.6v2.2a2 2 0 01-2.2 2A16.5 16.5 0 014.5 5.7a2 2 0 012-2.2z"
    />
  </Svg>
)

export const Clock = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle {...stroke} cx="12" cy="12" r="8.5" />
    <path {...stroke} d="M12 7.2V12l3 1.8" />
  </Svg>
)

export const Check = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M5 12.5l4.5 4.5L19 7.5" />
  </Svg>
)

export const Shield = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M12 3.2l7 2.6v5.6c0 4.3-3 7.6-7 9.4-4-1.8-7-5.1-7-9.4V5.8l7-2.6z" />
    <path {...stroke} d="M9.2 12.2l2 2 3.6-3.8" />
  </Svg>
)

export const Menu = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M4 7.5h16M4 12h16M4 16.5h16" />
  </Svg>
)

export const Close = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M6 6l12 12M18 6L6 18" />
  </Svg>
)

export const Leaf = ({ className }: IconProps) => (
  <Svg className={className}>
    <path {...stroke} d="M20 4c0 8-4.6 13-11 13H5c0-8 5-13 11-13h4z" />
    <path {...stroke} d="M4 20c2.5-4.5 6-7.5 10.5-9.5" />
  </Svg>
)

export const Users = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle {...stroke} cx="9" cy="8" r="3" />
    <path {...stroke} d="M3.5 19c0-3 2.5-5.2 5.5-5.2s5.5 2.2 5.5 5.2" />
    <path {...stroke} d="M16 5.4a3 3 0 010 5.6M17.5 13.9c1.9.6 3.2 2.4 3.2 4.6" />
  </Svg>
)

export const iconMap = {
  home: Home,
  calendar: Calendar,
  sparkle: Sparkle,
  play: Play,
  chat: Chat,
  pin: MapPin,
  document: Document,
  gallery: Gallery,
  mentorship: Mentorship,
  leaf: Leaf,
  users: Users,
  shield: Shield,
  clock: Clock,
} as const

export type IconName = keyof typeof iconMap
