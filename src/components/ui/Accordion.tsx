'use client'

import { useId, useState } from 'react'
import { ChevronDown } from '@/components/ui/Icons'
import { cn } from '@/lib/utils'

export interface AccordionItem {
  question: string
  answer: string
}

interface AccordionProps {
  items: AccordionItem[]
  /** Índice aberto inicialmente. Use -1 para começar tudo fechado. */
  defaultOpen?: number
  className?: string
  tone?: 'light' | 'plain'
}

/**
 * Acordeão acessível: cada cabeçalho é um <button> dentro de um heading,
 * com aria-expanded e aria-controls ligados ao painel correspondente.
 */
export function Accordion({ items, defaultOpen = 0, className, tone = 'light' }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const baseId = useId()

  return (
    <div className={cn('divide-y divide-sand/70', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        return (
          <div key={item.question} className={cn(tone === 'light' && 'px-1')}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full touch-target items-center justify-between gap-6 py-5 text-left font-sans text-[0.95rem] font-medium text-umber transition-colors hover:text-umber-deep sm:text-base"
              >
                <span>{item.question}</span>
                <span
                  className={cn(
                    'grid h-8 w-8 shrink-0 place-items-center rounded-full border border-sand text-taupe transition-transform duration-300 ease-editorial',
                    isOpen && 'rotate-180 border-taupe/50 bg-cream',
                  )}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pr-12"
            >
              <p className="max-w-prose text-[0.95rem] leading-relaxed text-umber-soft">
                {item.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
