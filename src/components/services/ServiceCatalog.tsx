'use client'

import { useState } from 'react'
import { ServiceCard } from '@/components/cards/ServiceCard'
import { Reveal } from '@/components/ui/Reveal'
import { serviceCategories, services, type ServiceCategoryId } from '@/data/services'
import { cn } from '@/lib/utils'

type Filter = ServiceCategoryId | 'todos'

/** Catálogo com filtro por categoria. Uma coluna no mobile, três no desktop. */
export function ServiceCatalog() {
  const [filter, setFilter] = useState<Filter>('todos')

  const visible = filter === 'todos' ? services : services.filter((s) => s.category === filter)

  /* Só exibe categorias que possuem ao menos um serviço. */
  const usedCategories = serviceCategories.filter((category) =>
    services.some((service) => service.category === category.id),
  )

  return (
    <section className="bg-porcelain py-16 sm:py-20" aria-label="Catálogo de procedimentos">
      <div className="container max-w-content">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por categoria">
          <FilterButton active={filter === 'todos'} onClick={() => setFilter('todos')}>
            Todos
          </FilterButton>
          {usedCategories.map((category) => (
            <FilterButton
              key={category.id}
              active={filter === category.id}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </FilterButton>
          ))}
        </div>

        <p aria-live="polite" className="mt-5 text-[0.8rem] text-taupe">
          {visible.length} {visible.length === 1 ? 'procedimento' : 'procedimentos'} em exibição
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visible.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={(index % 3) * 70}>
              <ServiceCard service={service} priority={index < 3} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'touch-target rounded-pill border px-5 py-2.5 font-sans text-[0.72rem] font-medium uppercase tracking-[0.12em] transition-all duration-300 ease-editorial',
        active
          ? 'border-umber bg-umber text-cream shadow-soft'
          : 'border-sand bg-white/70 text-umber-soft hover:border-taupe/50 hover:text-umber-deep',
      )}
    >
      {children}
    </button>
  )
}
