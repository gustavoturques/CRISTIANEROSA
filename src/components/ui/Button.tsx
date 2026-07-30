import Link from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { ArrowRight } from '@/components/ui/Icons'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'text'
  | 'checkout'
  | 'booking'
  | 'whatsapp'

export type ButtonSize = 'sm' | 'md' | 'lg'

/*
 * O rótulo pode quebrar em telas estreitas — é o que evita estouro
 * horizontal com textos longos. Para que dois botões lado a lado não
 * sejam espremidos no desktop, use `flex-wrap` no container.
 */
const base =
  'group/btn inline-flex touch-target items-center justify-center gap-2.5 rounded-pill text-center font-sans font-medium uppercase tracking-[0.14em] transition-all duration-300 ease-editorial disabled:cursor-not-allowed disabled:opacity-55'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-umber text-cream shadow-soft hover:bg-umber-deep hover:shadow-lifted focus-visible:ring-umber',
  secondary:
    'border border-taupe/35 bg-transparent text-umber hover:border-taupe hover:bg-cream',
  text: 'px-0 text-taupe hover:text-umber-deep normal-case tracking-normal font-normal',
  checkout:
    'bg-champagne text-white shadow-soft hover:bg-champagne-deep hover:shadow-lifted',
  booking:
    'bg-taupe text-cream shadow-soft hover:bg-taupe-deep hover:shadow-lifted',
  whatsapp:
    'border border-taupe/30 bg-white text-umber hover:border-taupe hover:bg-cream',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-[0.68rem]',
  md: 'px-7 py-3.5 text-[0.72rem]',
  lg: 'px-9 py-4 text-[0.78rem]',
}

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  withArrow?: boolean
  children: ReactNode
  className?: string
}

function content(children: ReactNode, withArrow?: boolean) {
  return (
    <>
      {/* inline-flex mantém ícone e rótulo na mesma linha */}
      <span className="inline-flex items-center gap-2.5">{children}</span>
      {withArrow && (
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 ease-editorial group-hover/btn:translate-x-1" />
      )}
    </>
  )
}

function classes({ variant = 'primary', size = 'md', fullWidth, className }: CommonProps) {
  return cn(base, variants[variant], variant !== 'text' && sizes[size], fullWidth && 'w-full', className)
}

/* ---------------------------- Link interno ---------------------------- */

interface LinkButtonProps extends CommonProps {
  href: string
  /** Define como link externo: abre em nova aba com rel seguro. */
  external?: boolean
  onClick?: () => void
  'aria-label'?: string
}

export function LinkButton({ href, external, onClick, ...props }: LinkButtonProps) {
  const { children, withArrow } = props
  const className = classes(props)

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
        aria-label={props['aria-label']}
      >
        {content(children, withArrow)}
      </a>
    )
  }

  return (
    <Link href={href} className={className} onClick={onClick} aria-label={props['aria-label']}>
      {content(children, withArrow)}
    </Link>
  )
}

/* ------------------------------- Botão -------------------------------- */

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  variant,
  size,
  fullWidth,
  withArrow,
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      className={classes({ variant, size, fullWidth, className, children, withArrow })}
    >
      {content(children, withArrow)}
    </button>
  )
}

/* ---------------------- Âncora externa genérica ----------------------- */

type ExternalLinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>

export function ExternalButton({
  variant,
  size,
  fullWidth,
  withArrow,
  children,
  className,
  ...rest
}: ExternalLinkProps) {
  return (
    <a
      {...rest}
      target="_blank"
      rel="noopener noreferrer"
      className={classes({ variant, size, fullWidth, className, children, withArrow })}
    >
      {content(children, withArrow)}
    </a>
  )
}
