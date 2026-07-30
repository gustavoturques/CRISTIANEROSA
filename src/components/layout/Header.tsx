'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Logo } from '@/components/layout/Logo'
import { MobileNav } from '@/components/layout/MobileNav'
import { LinkButton } from '@/components/ui/Button'
import { Calendar } from '@/components/ui/Icons'
import { mainNav } from '@/data/site-config'
import { track } from '@/lib/analytics'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 ease-editorial',
        scrolled
          ? 'border-b border-linen bg-porcelain/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container flex h-[var(--header-height)] max-w-content items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'group relative py-2 font-sans text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-colors',
                    isActive(item.href) ? 'text-umber-deep' : 'text-umber-soft hover:text-umber-deep',
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      'absolute -bottom-0.5 left-0 h-px bg-taupe transition-all duration-300 ease-editorial',
                      isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full',
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LinkButton
            href="/agendamento"
            variant="primary"
            size="sm"
            className="hidden lg:inline-flex"
            onClick={() => track('booking_start', { origin: 'header' })}
          >
            Agendar avaliação
          </LinkButton>

          {/* Acesso rápido ao agendamento no mobile */}
          <Link
            href="/agendamento"
            aria-label="Agendar avaliação"
            onClick={() => track('booking_start', { origin: 'header_mobile' })}
            className="grid h-11 w-11 touch-target place-items-center rounded-full border border-taupe/25 bg-white/70 text-umber transition-colors hover:border-taupe hover:bg-cream lg:hidden"
          >
            <Calendar className="h-5 w-5" />
          </Link>

          <MobileNav />
        </div>
      </div>
    </header>
  )
}
