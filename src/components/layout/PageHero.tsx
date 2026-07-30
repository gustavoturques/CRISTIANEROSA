import Link from 'next/link'
import type { ReactNode } from 'react'

interface Crumb {
  name: string
  path: string
}

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  breadcrumbs?: Crumb[]
  children?: ReactNode
}

/** Cabeçalho editorial padrão das páginas internas. */
export function PageHero({ eyebrow, title, description, breadcrumbs, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-cream pb-14 pt-10 sm:pb-20 sm:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-porcelain/70"
      />
      <div className="container relative max-w-content">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Trilha de navegação" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 text-[0.72rem] text-taupe">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.path} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {index === breadcrumbs.length - 1 ? (
                    <span aria-current="page" className="text-umber-soft">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link href={crumb.path} className="transition-colors hover:text-umber-deep">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="eyebrow">
          <span className="mr-3 inline-block h-px w-8 align-middle bg-taupe/60" />
          {eyebrow}
        </p>

        <h1 className="mt-5 max-w-4xl text-display-sm sm:text-display">{title}</h1>

        {description && <div className="lead mt-6 max-w-2xl">{description}</div>}

        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  )
}
