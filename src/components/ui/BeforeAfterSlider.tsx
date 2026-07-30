'use client'

import Image from 'next/image'
import { useCallback, useRef, useState } from 'react'
import type { ResultCase } from '@/data/testimonials'

interface BeforeAfterSliderProps {
  item: ResultCase
  priority?: boolean
}

/**
 * Comparador antes/depois acessível.
 * O controle é um <input type="range">, portanto funciona com teclado,
 * leitores de tela e toque sem lógica adicional de arrasto.
 */
export function BeforeAfterSlider({ item, priority = false }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)

  const handlePointer = useCallback((clientX: number) => {
    const node = containerRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }, [])

  return (
    <figure className="group overflow-hidden rounded-card border border-linen bg-white shadow-soft">
      <div
        ref={containerRef}
        className="relative aspect-[4/5] w-full select-none overflow-hidden bg-cream"
        onPointerMove={(event) => {
          if (event.pressure > 0 || event.buttons === 1) handlePointer(event.clientX)
        }}
      >
        {/* Depois (base) */}
        <Image
          src={item.afterImage}
          alt={item.afterAlt}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 420px"
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className="object-cover"
        />

        {/* Antes (recortado pela posição do controle) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.beforeImage}
            alt={item.beforeAlt}
            fill
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 420px"
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            className="object-cover"
          />
        </div>

        {/* Linha divisória */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-white/90 shadow-[0_0_0_1px_rgba(75,52,44,0.15)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white bg-white/90 text-taupe shadow-soft">
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.5 8L6 12l3.5 4M14.5 8l3.5 4-3.5 4"
              />
            </svg>
          </span>
        </div>

        {/* Legendas */}
        <span className="absolute bottom-3 left-3 rounded-pill bg-umber/75 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-eyebrow text-cream">
          Antes
        </span>
        <span className="absolute bottom-3 right-3 rounded-pill bg-umber/75 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-eyebrow text-cream">
          Depois
        </span>

        {/* Controle acessível sobreposto */}
        <label className="sr-only" htmlFor={`slider-${item.id}`}>
          Comparar imagem de antes e depois — {item.title}
        </label>
        <input
          id={`slider-${item.id}`}
          type="range"
          min={0}
          max={100}
          step={1}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-valuetext={`${Math.round(position)}% da imagem de antes visível`}
          className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent focus-visible:ring-2 focus-visible:ring-champagne [&::-moz-range-thumb]:h-10 [&::-moz-range-thumb]:w-10 [&::-moz-range-thumb]:cursor-ew-resize [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:h-10 [&::-webkit-slider-thumb]:w-10 [&::-webkit-slider-thumb]:cursor-ew-resize [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-transparent"
        />
      </div>

      <figcaption className="space-y-2 p-5">
        <h3 className="font-serif text-xl text-umber-deep">{item.title}</h3>
        <p className="text-sm leading-relaxed text-umber-soft">{item.description}</p>
        <p className="text-xs text-taupe">Sessões: {item.sessions}</p>
      </figcaption>
    </figure>
  )
}
