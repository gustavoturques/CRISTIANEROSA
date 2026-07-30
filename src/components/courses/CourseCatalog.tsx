'use client'

import { useState } from 'react'
import { CourseCard } from '@/components/cards/CourseCard'
import { Reveal } from '@/components/ui/Reveal'
import { courseCategories, courses, type CourseCategoryId } from '@/data/courses'
import { cn } from '@/lib/utils'

type Filter = CourseCategoryId | 'todos'

/**
 * Catálogo de cursos. O filtro só é exibido quando existem produtos
 * suficientes para justificá-lo.
 */
export function CourseCatalog() {
  const [filter, setFilter] = useState<Filter>('todos')

  const usedCategories = courseCategories.filter((category) =>
    courses.some((course) => course.category === category.id),
  )
  const showFilters = courses.length >= 4 && usedCategories.length > 1

  const visible = filter === 'todos' ? courses : courses.filter((c) => c.category === filter)

  return (
    <section className="bg-porcelain py-16 sm:py-20" aria-label="Catálogo de cursos">
      <div className="container max-w-content">
        {showFilters && (
          <>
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
              {visible.length} {visible.length === 1 ? 'formação em exibição' : 'formações em exibição'}
            </p>
          </>
        )}

        <ul className={cn('grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6', showFilters ? 'mt-8' : 'mt-0')}>
          {visible.map((course, index) => (
            <Reveal as="li" key={course.slug} delay={(index % 3) * 70}>
              <CourseCard course={course} priority={index < 3} />
            </Reveal>
          ))}
        </ul>

        {visible.length === 0 && (
          <p className="mt-10 text-center text-[0.9rem] text-umber-soft">
            Nenhuma formação nesta categoria por enquanto.
          </p>
        )}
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
