/**
 * ====================================================================
 * DEPOIMENTOS E RESULTADOS — [CRISTIANE_TESTIMONIALS]
 * --------------------------------------------------------------------
 * Publique apenas depoimentos e imagens com AUTORIZAÇÃO EXPRESSA da
 * pessoa retratada (ver /politicas/imagem).
 *
 * Imagens de antes e depois devem manter enquadramento e iluminação
 * comparáveis, sem edição que altere o resultado.
 * ====================================================================
 */

export interface Testimonial {
  id: string
  name: string
  context: string
  quote: string
  type: 'cliente' | 'aluno' | 'mentoria'
}

export const testimonials: Testimonial[] = [
  {
    id: 'depoimento-1',
    name: '[CRISTIANE_TESTIMONIALS] — Nome',
    context: 'Avaliação estética e acompanhamento',
    quote:
      'Espaço reservado para um depoimento real autorizado. Substitua este texto pelo relato da pessoa atendida, mantendo o conteúdo original.',
    type: 'cliente',
  },
  {
    id: 'depoimento-2',
    name: '[CRISTIANE_TESTIMONIALS] — Nome',
    context: 'Protocolo facial personalizado',
    quote:
      'Espaço reservado para um depoimento real autorizado. Recomenda-se guardar o registro da autorização junto ao texto publicado.',
    type: 'cliente',
  },
  {
    id: 'depoimento-3',
    name: '[CRISTIANE_TESTIMONIALS] — Nome',
    context: 'Aluno de formação online',
    quote:
      'Espaço reservado para o depoimento de um aluno. Evite promessas de resultado e mantenha o relato fiel ao que foi enviado.',
    type: 'aluno',
  },
  {
    id: 'depoimento-4',
    name: '[CRISTIANE_TESTIMONIALS] — Nome',
    context: 'Mentoria presencial',
    quote:
      'Espaço reservado para o depoimento de um participante da mentoria presencial.',
    type: 'mentoria',
  },
]

export interface ResultCase {
  id: string
  title: string
  description: string
  /** [CRISTIANE_RESULTS_IMAGES] */
  beforeImage: string
  beforeAlt: string
  afterImage: string
  afterAlt: string
  sessions: string
  authorized: boolean
}

export const resultCases: ResultCase[] = [
  {
    id: 'caso-1',
    title: 'Protocolo facial personalizado',
    description:
      'Acompanhamento conduzido após avaliação inicial, com protocolo definido individualmente e orientação de cuidado domiciliar.',
    beforeImage: '/images/placeholder-before.svg',
    beforeAlt: 'Registro anterior ao acompanhamento — [CRISTIANE_RESULTS_IMAGES]',
    afterImage: '/images/placeholder-after.svg',
    afterAlt: 'Registro posterior ao acompanhamento — [CRISTIANE_RESULTS_IMAGES]',
    sessions: '[Informar número de sessões]',
    authorized: true,
  },
  {
    id: 'caso-2',
    title: 'Cuidados para textura e luminosidade',
    description:
      'Sequência de sessões com reavaliações periódicas e ajustes conforme a resposta observada.',
    beforeImage: '/images/placeholder-before.svg',
    beforeAlt: 'Registro anterior ao acompanhamento — [CRISTIANE_RESULTS_IMAGES]',
    afterImage: '/images/placeholder-after.svg',
    afterAlt: 'Registro posterior ao acompanhamento — [CRISTIANE_RESULTS_IMAGES]',
    sessions: '[Informar número de sessões]',
    authorized: true,
  },
  {
    id: 'caso-3',
    title: 'Protocolo corporal personalizado',
    description:
      'Plano corporal construído após avaliação, com etapas e intervalos definidos previamente.',
    beforeImage: '/images/placeholder-before.svg',
    beforeAlt: 'Registro anterior ao acompanhamento — [CRISTIANE_RESULTS_IMAGES]',
    afterImage: '/images/placeholder-after.svg',
    afterAlt: 'Registro posterior ao acompanhamento — [CRISTIANE_RESULTS_IMAGES]',
    sessions: '[Informar número de sessões]',
    authorized: true,
  },
]

export const resultsDisclaimer =
  'Cada protocolo é definido de forma individual. Os resultados apresentados representam experiências reais e autorizadas, mas podem variar de acordo com as características, o histórico e as necessidades de cada pessoa.'
