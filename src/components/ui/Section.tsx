import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  children: ReactNode
  id?: string
  className?: string
  /** Tom de fundo da seção. */
  tone?: 'porcelain' | 'cream' | 'linen' | 'umber' | 'none'
  /** Espaçamento vertical. */
  spacing?: 'sm' | 'md' | 'lg'
  /** Aplica o divisor curvo suave no topo. */
  curved?: boolean
  ariaLabel?: string
}

const tones = {
  porcelain: 'bg-porcelain',
  cream: 'bg-cream',
  linen: 'bg-linen',
  umber: 'bg-umber text-cream',
  none: '',
}

const spacings = {
  sm: 'py-14 sm:py-16',
  md: 'py-16 sm:py-24',
  lg: 'py-20 sm:py-28 lg:py-32',
}

export function Section({
  children,
  id,
  className,
  tone = 'none',
  spacing = 'md',
  curved = false,
  ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(tones[tone], spacings[spacing], curved && 'curve-top', className)}
    >
      <div className="container max-w-content">{children}</div>
    </section>
  )
}

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  /** Usa o nível h1 quando a seção é o título principal da página. */
  as?: 'h1' | 'h2'
  className?: string
  inverted?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  className,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <p className={cn('eyebrow mb-4', inverted && 'text-champagne-light')}>
          <span className="mr-3 inline-block h-px w-8 align-middle bg-current opacity-50" />
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          'text-display-sm sm:text-display',
          inverted && 'text-cream',
        )}
      >
        {title}
      </Tag>
      {description && (
        <div className={cn('lead mt-5', inverted && 'text-cream/75')}>{description}</div>
      )}
    </div>
  )
}
