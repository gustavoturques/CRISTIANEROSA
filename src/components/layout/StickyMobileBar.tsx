'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { iconMap } from '@/components/ui/Icons'
import { mobileBarNav } from '@/data/site-config'
import { track } from '@/lib/analytics'
import { cn } from '@/lib/utils'

/**
 * Barra de ações fixa do mobile. O espaçamento inferior do <main> em
 * layout.tsx garante que ela nunca cubra o conteúdo.
 */
export function StickyMobileBar() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Ações rápidas"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-linen bg-porcelain/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {mobileBarNav.map((item) => {
          const Icon = iconMap[item.icon]
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
          const emphasis = 'emphasis' in item && item.emphasis

          return (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => emphasis && track('booking_start', { origin: 'sticky_bar' })}
                className={cn(
                  'flex flex-1 touch-target flex-col items-center justify-center gap-1 px-1 py-2.5 text-[0.6rem] font-medium tracking-wide transition-colors',
                  active ? 'text-umber-deep' : 'text-umber-soft',
                )}
              >
                <span
                  className={cn(
                    'grid h-9 w-9 place-items-center rounded-full transition-all duration-300 ease-editorial',
                    emphasis
                      ? 'bg-umber text-cream shadow-soft'
                      : active
                        ? 'bg-cream text-umber-deep'
                        : 'text-taupe',
                  )}
                >
                  <Icon className="h-[1.15rem] w-[1.15rem]" />
                </span>
                <span className={cn(emphasis && 'font-semibold text-umber-deep')}>{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
