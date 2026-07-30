import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Shield } from '@/components/ui/Icons'
import { getCategoryLabel, type Service } from '@/data/services'

interface ServiceCardProps {
  service: Service
  /** A primeira linha da grade carrega imagem com prioridade. */
  priority?: boolean
}

export function ServiceCard({ service, priority = false }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-linen bg-white/80 shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-1 hover:shadow-lifted">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 400px"
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-pill bg-porcelain/92 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-eyebrow text-taupe backdrop-blur-sm">
          {getCategoryLabel(service.category)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl leading-snug text-umber-deep">{service.name}</h3>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-umber-soft">
          {service.shortDescription}
        </p>

        <p className="mt-4 text-[0.82rem] leading-relaxed text-taupe">
          <span className="font-medium text-umber-soft">Objetivo: </span>
          {service.objective}
        </p>

        <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.72rem] text-umber-soft">
          <li className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-taupe" />
            {service.duration}
          </li>
          {service.requiresEvaluation && (
            <li className="flex items-center gap-1.5 text-taupe">
              <Shield className="h-3.5 w-3.5" />
              Requer avaliação prévia
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
          <Link
            href={`/procedimentos/${service.slug}`}
            className="inline-flex touch-target items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-umber-deep transition-colors hover:text-taupe"
          >
            Saiba mais
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
          </Link>
          <Link
            href="/agendamento"
            className="inline-flex touch-target items-center text-[0.72rem] font-medium uppercase tracking-[0.14em] text-taupe underline underline-offset-4 transition-colors hover:text-umber-deep"
          >
            Agendar avaliação
          </Link>
        </div>
      </div>
    </article>
  )
}
