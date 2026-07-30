import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Play, Shield } from '@/components/ui/Icons'
import { getCourseCategoryLabel, type Course } from '@/data/courses'

interface CourseCardProps {
  course: Course
  priority?: boolean
}

export function CourseCard({ course, priority = false }: CourseCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-linen bg-white/80 shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-1 hover:shadow-lifted">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
        <Image
          src={course.cover}
          alt={course.coverAlt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 400px"
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-pill bg-porcelain/92 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-eyebrow text-taupe backdrop-blur-sm">
          {getCourseCategoryLabel(course.category)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl leading-snug text-umber-deep">{course.name}</h3>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-umber-soft">{course.promise}</p>

        <dl className="mt-5 space-y-2 text-[0.78rem] text-umber-soft">
          <div className="flex gap-2">
            <dt className="shrink-0 text-taupe">Para quem:</dt>
            <dd>{course.audience}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="shrink-0 text-taupe">Formato:</dt>
            <dd className="flex items-center gap-1.5">
              <Play className="h-3.5 w-3.5 shrink-0 text-taupe" />
              {course.format}
            </dd>
          </div>
          {course.accessDuration && (
            <div className="flex gap-2">
              <dt className="shrink-0 text-taupe">Acesso:</dt>
              <dd>{course.accessDuration}</dd>
            </div>
          )}
          {course.certificate && (
            <div className="flex gap-2">
              <dt className="shrink-0 text-taupe">Certificado:</dt>
              <dd className="flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 shrink-0 text-taupe" />
                {course.certificate}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p className="font-serif text-xl text-umber-deep">
            {course.price || <span className="text-base text-taupe">Consultar oferta</span>}
          </p>
          <Link
            href={`/cursos/${course.slug}`}
            className="inline-flex touch-target items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-umber-deep transition-colors hover:text-taupe"
          >
            Conhecer formação
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}
