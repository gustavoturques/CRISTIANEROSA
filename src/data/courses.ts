/**
 * ====================================================================
 * CURSOS E VIDEOAULAS — [CRISTIANE_HOTMART_COURSES]
 * --------------------------------------------------------------------
 * As aulas NÃO ficam hospedadas neste site. O site é a vitrine
 * comercial; a Hotmart cuida do checkout, do pagamento e do acesso.
 *
 * Para publicar um curso:
 *  1. Copie um objeto do array `courses`;
 *  2. Troque o `slug` (único, sem acento e sem espaço);
 *  3. Cole o link do checkout em `hotmart.checkoutUrl`
 *     — [CRISTIANE_HOTMART_CHECKOUT_URLS];
 *  4. Atualize os textos da página de vendas.
 *
 * A página individual é gerada automaticamente em /cursos/[slug].
 * ====================================================================
 */

export const courseCategories = [
  { id: 'estetica-avancada', label: 'Estética avançada' },
  { id: 'cosmetologia', label: 'Cosmetologia' },
  { id: 'atendimento', label: 'Atendimento profissional' },
  { id: 'protocolos', label: 'Protocolos' },
  { id: 'carreira', label: 'Gestão de carreira' },
  { id: 'mentorias-gravadas', label: 'Mentorias gravadas' },
  { id: 'aulas-avulsas', label: 'Aulas avulsas' },
] as const

export type CourseCategoryId = (typeof courseCategories)[number]['id']

export interface CourseModule {
  title: string
  lessons: string[]
}

export interface Course {
  slug: string
  name: string
  category: CourseCategoryId
  /** Promessa curta exibida no card do catálogo. */
  promise: string
  audience: string
  format: string
  /** Duração do acesso. Deixe vazio se não se aplica. */
  accessDuration: string
  /** Emissão de certificado. Deixe vazio se não se aplica. */
  certificate: string
  /** Preço exibido. Use string vazia para mostrar "Consultar oferta". */
  price: string
  priceNote: string
  cover: string
  coverAlt: string
  featured: boolean
  hotmart: {
    /** ID do produto na Hotmart. [CRISTIANE_HOTMART_COURSES] */
    productId: string
    /** URL do checkout. [CRISTIANE_HOTMART_CHECKOUT_URLS] */
    checkoutUrl: string
    /** Página pública do produto na Hotmart (opcional). */
    productPageUrl: string
    /** Nome usado no parâmetro utm_campaign. */
    campaign: string
  }
  hero: {
    eyebrow: string
    headline: string
    subheadline: string
  }
  transformation: string
  forWhom: string[]
  learnings: string[]
  modules: CourseModule[]
  materials: string[]
  accessConditions: string[]
  /** Garantia. Preencha apenas quando confirmada contratualmente. */
  guarantee: string
  faqs: { question: string; answer: string }[]
}

export const courses: Course[] = [
  {
    slug: 'formacao-em-estetica-avancada',
    name: 'Formação em Estética Avançada',
    category: 'estetica-avancada',
    promise:
      'Estruture protocolos com critério técnico, da avaliação inicial ao acompanhamento do resultado.',
    audience: 'Profissionais e estudantes de estética',
    format: 'Videoaulas gravadas • acesso pela Hotmart',
    accessDuration: '[Definir duração do acesso]',
    certificate: '[Confirmar emissão de certificado]',
    price: '',
    priceNote: 'Consultar oferta vigente na página de checkout.',
    cover: '/images/placeholder-course-1.svg',
    coverAlt: 'Capa do curso Formação em Estética Avançada — imagem ilustrativa',
    featured: true,
    hotmart: {
      productId: '[CRISTIANE_HOTMART_COURSES]',
      checkoutUrl: 'https://pay.hotmart.com/', // [CRISTIANE_HOTMART_CHECKOUT_URLS]
      productPageUrl: '',
      campaign: 'formacao_estetica_avancada',
    },
    hero: {
      eyebrow: 'FORMAÇÃO ONLINE',
      headline: 'Da avaliação ao protocolo: um método para decidir com segurança.',
      subheadline:
        'Uma formação estruturada para profissionais que querem sair da execução automática e passar a construir protocolos com fundamento.',
    },
    transformation:
      'Ao final, você terá um caminho claro para avaliar, planejar e conduzir atendimentos com critério técnico e comunicação profissional.',
    forWhom: [
      'Profissionais de estética que desejam aprofundar a base técnica',
      'Quem executa protocolos, mas sente insegurança ao planejá-los',
      'Quem quer padronizar a condução dos próprios atendimentos',
    ],
    learnings: [
      'Como conduzir uma avaliação estética estruturada',
      'Critérios para a escolha de protocolos',
      'Organização das etapas de um plano de acompanhamento',
      'Comunicação de expectativas com o cliente',
      'Registro e acompanhamento da evolução',
    ],
    modules: [
      {
        title: 'Módulo 1 — Fundamentos da avaliação',
        lessons: [
          'A lógica da avaliação estética',
          'Anamnese e escuta profissional',
          'Registro das informações relevantes',
        ],
      },
      {
        title: 'Módulo 2 — Construção de protocolos',
        lessons: [
          'Critérios de indicação',
          'Sequência e intervalos entre sessões',
          'Ajustes ao longo do acompanhamento',
        ],
      },
      {
        title: 'Módulo 3 — Condução do atendimento',
        lessons: [
          'Organização do espaço e do fluxo',
          'Comunicação de expectativas',
          'Orientações de cuidado domiciliar',
        ],
      },
      {
        title: 'Módulo 4 — Acompanhamento e resultado',
        lessons: [
          'Reavaliação periódica',
          'Documentação da evolução',
          'Encerramento e manutenção',
        ],
      },
    ],
    materials: [
      'Videoaulas gravadas',
      'Materiais de apoio em PDF',
      '[Listar demais materiais incluídos]',
    ],
    accessConditions: [
      'Acesso liberado pela Hotmart após a confirmação do pagamento',
      'Conteúdo assistido diretamente na área de alunos da Hotmart',
      'Assistir quando e quantas vezes quiser, dentro do período de acesso',
    ],
    guarantee: '',
    faqs: [
      {
        question: 'Como recebo o acesso?',
        answer:
          'Após a confirmação do pagamento, o acesso é enviado pela Hotmart para o e-mail cadastrado na compra. As aulas ficam disponíveis na área de alunos da própria Hotmart.',
      },
      {
        question: 'Preciso ter formação prévia?',
        answer:
          'A formação foi construída para profissionais e estudantes da área. Se você está começando, o conteúdo introdutório dos primeiros módulos apoia o acompanhamento.',
      },
      {
        question: 'O curso oferece certificado?',
        answer:
          '[Confirmar emissão de certificado]. Assim que definido, a informação será exibida nesta página.',
      },
    ],
  },
  {
    slug: 'cosmetologia-na-pratica',
    name: 'Cosmetologia na Prática',
    category: 'cosmetologia',
    promise:
      'Entenda ativos, combinações e rotinas para prescrever cuidado domiciliar com propriedade.',
    audience: 'Profissionais da estética e da cosmetologia',
    format: 'Videoaulas gravadas • acesso pela Hotmart',
    accessDuration: '[Definir duração do acesso]',
    certificate: '[Confirmar emissão de certificado]',
    price: '',
    priceNote: 'Consultar oferta vigente na página de checkout.',
    cover: '/images/placeholder-course-2.svg',
    coverAlt: 'Capa do curso Cosmetologia na Prática — imagem ilustrativa',
    featured: true,
    hotmart: {
      productId: '[CRISTIANE_HOTMART_COURSES]',
      checkoutUrl: 'https://pay.hotmart.com/',
      productPageUrl: '',
      campaign: 'cosmetologia_na_pratica',
    },
    hero: {
      eyebrow: 'CURSO ONLINE',
      headline: 'Ativos, combinações e rotinas explicados com clareza.',
      subheadline:
        'Um curso direto ao ponto para quem quer entender o que está prescrevendo — e por quê.',
    },
    transformation:
      'Você passa a montar rotinas domiciliares coerentes, evitando combinações inadequadas e comunicando escolhas com segurança.',
    forWhom: [
      'Profissionais que orientam cuidado domiciliar',
      'Quem tem dúvidas sobre combinação de ativos',
      'Quem quer estruturar prescrições de forma consistente',
    ],
    learnings: [
      'Leitura crítica de rótulos e formulações',
      'Classes de ativos e suas aplicações',
      'Combinações que exigem atenção',
      'Construção de rotinas de manhã e noite',
      'Comunicação da rotina para o cliente',
    ],
    modules: [
      {
        title: 'Módulo 1 — Bases da cosmetologia',
        lessons: ['Estrutura de uma formulação', 'Veículos e apresentações', 'Leitura de rótulos'],
      },
      {
        title: 'Módulo 2 — Classes de ativos',
        lessons: ['Hidratação e barreira', 'Renovação', 'Fotoproteção'],
      },
      {
        title: 'Módulo 3 — Montagem de rotinas',
        lessons: ['Rotina de manhã', 'Rotina de noite', 'Introdução gradual de ativos'],
      },
    ],
    materials: ['Videoaulas gravadas', 'Guia de consulta rápida', '[Listar demais materiais]'],
    accessConditions: [
      'Acesso liberado pela Hotmart após a confirmação do pagamento',
      'Conteúdo assistido na área de alunos da Hotmart',
    ],
    guarantee: '',
    faqs: [
      {
        question: 'As aulas ficam disponíveis por quanto tempo?',
        answer:
          'O período de acesso é o informado na página de checkout da Hotmart no momento da compra. [Definir duração do acesso]',
      },
      {
        question: 'O pagamento é feito neste site?',
        answer:
          'Não. O pagamento é processado com segurança pela Hotmart. Este site apresenta o conteúdo e direciona para o checkout oficial.',
      },
    ],
  },
  {
    slug: 'atendimento-e-experiencia-do-cliente',
    name: 'Atendimento e Experiência do Cliente',
    category: 'atendimento',
    promise:
      'Construa uma experiência de atendimento que sustenta autoridade e fideliza sem esforço.',
    audience: 'Profissionais autônomos e equipes de clínicas',
    format: 'Videoaulas gravadas • acesso pela Hotmart',
    accessDuration: '[Definir duração do acesso]',
    certificate: '',
    price: '',
    priceNote: 'Consultar oferta vigente na página de checkout.',
    cover: '/images/placeholder-course-3.svg',
    coverAlt: 'Capa do curso Atendimento e Experiência do Cliente — imagem ilustrativa',
    featured: false,
    hotmart: {
      productId: '[CRISTIANE_HOTMART_COURSES]',
      checkoutUrl: 'https://pay.hotmart.com/',
      productPageUrl: '',
      campaign: 'atendimento_experiencia',
    },
    hero: {
      eyebrow: 'CURSO ONLINE',
      headline: 'A experiência começa antes da primeira sessão.',
      subheadline:
        'Do primeiro contato ao pós-atendimento: como estruturar uma jornada que comunica cuidado e profissionalismo.',
    },
    transformation:
      'Sua rotina de atendimento passa a ter um padrão claro, do agendamento ao retorno, reduzindo ruídos e retrabalho.',
    forWhom: [
      'Profissionais que atendem sozinhos e acumulam funções',
      'Clínicas que querem padronizar o atendimento',
      'Quem perde tempo com agendamentos manuais',
    ],
    learnings: [
      'Mapeamento da jornada do cliente',
      'Padronização do primeiro contato',
      'Organização da agenda e das confirmações',
      'Comunicação no pós-atendimento',
    ],
    modules: [
      {
        title: 'Módulo 1 — Jornada do cliente',
        lessons: ['Pontos de contato', 'Primeira impressão', 'Expectativas'],
      },
      {
        title: 'Módulo 2 — Processos',
        lessons: ['Agenda e confirmações', 'Roteiros de atendimento', 'Pós-atendimento'],
      },
    ],
    materials: ['Videoaulas gravadas', 'Modelos de roteiro', '[Listar demais materiais]'],
    accessConditions: [
      'Acesso liberado pela Hotmart após a confirmação do pagamento',
      'Conteúdo assistido na área de alunos da Hotmart',
    ],
    guarantee: '',
    faqs: [
      {
        question: 'É indicado para quem está começando?',
        answer:
          'Sim. O conteúdo trata da organização do atendimento e pode ser aplicado desde os primeiros clientes.',
      },
    ],
  },
  {
    slug: 'aula-avulsa-avaliacao-estetica',
    name: 'Aula Avulsa: Avaliação Estética',
    category: 'aulas-avulsas',
    promise: 'Uma aula objetiva sobre como conduzir a primeira avaliação com estrutura.',
    audience: 'Profissionais e estudantes de estética',
    format: 'Videoaula única • acesso pela Hotmart',
    accessDuration: '[Definir duração do acesso]',
    certificate: '',
    price: '',
    priceNote: 'Consultar oferta vigente na página de checkout.',
    cover: '/images/placeholder-course-4.svg',
    coverAlt: 'Capa da aula avulsa sobre avaliação estética — imagem ilustrativa',
    featured: false,
    hotmart: {
      productId: '[CRISTIANE_HOTMART_COURSES]',
      checkoutUrl: 'https://pay.hotmart.com/',
      productPageUrl: '',
      campaign: 'aula_avaliacao_estetica',
    },
    hero: {
      eyebrow: 'AULA AVULSA',
      headline: 'A primeira avaliação define todo o restante.',
      subheadline:
        'Uma aula direta sobre o que perguntar, o que observar e como registrar a avaliação inicial.',
    },
    transformation:
      'Você sai com um roteiro aplicável já no próximo atendimento.',
    forWhom: [
      'Quem quer um conteúdo pontual e aplicável',
      'Profissionais em início de carreira',
      'Quem deseja conhecer o método antes de uma formação completa',
    ],
    learnings: [
      'Roteiro de anamnese',
      'Pontos de observação',
      'Registro das informações',
      'Encaminhamento para o protocolo',
    ],
    modules: [
      {
        title: 'Aula única',
        lessons: ['Roteiro completo da avaliação inicial'],
      },
    ],
    materials: ['Videoaula gravada', 'Roteiro em PDF'],
    accessConditions: [
      'Acesso liberado pela Hotmart após a confirmação do pagamento',
      'Conteúdo assistido na área de alunos da Hotmart',
    ],
    guarantee: '',
    faqs: [
      {
        question: 'Essa aula faz parte de alguma formação?',
        answer:
          'O conteúdo é independente e pode ser adquirido separadamente. Informações sobre condições especiais são apresentadas na própria página de checkout.',
      },
    ],
  },
]

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug)
}

export function getCourseCategoryLabel(id: CourseCategoryId): string {
  return courseCategories.find((category) => category.id === id)?.label ?? ''
}
