import Link from 'next/link'
import { siteConfig } from '@/data/site-config'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  inverted?: boolean
  /** Quando true, o logotipo não é um link (uso no footer da própria home). */
  static?: boolean
}

/**
 * Wordmark tipográfico. Ao substituir por [CRISTIANE_LOGO], troque o
 * conteúdo interno por <Image src={siteConfig.logo} ... />.
 */
export function Logo({ className, inverted = false, static: isStatic = false }: LogoProps) {
  const mark = (
    <span className={cn('flex flex-col leading-none', className)}>
      <span
        className={cn(
          'font-serif text-[1.35rem] tracking-[0.02em] sm:text-2xl',
          inverted ? 'text-cream' : 'text-umber-deep',
        )}
      >
        Cristiane Rosa
      </span>
      <span
        className={cn(
          'mt-1 font-sans text-[0.52rem] uppercase tracking-[0.34em]',
          inverted ? 'text-champagne-light' : 'text-taupe',
        )}
      >
        Estética Avançada
      </span>
    </span>
  )

  if (isStatic) return mark

  return (
    <Link href="/" className="inline-flex touch-target items-center" aria-label={`${siteConfig.name} — página inicial`}>
      {mark}
    </Link>
  )
}
