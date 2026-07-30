/**
 * ====================================================================
 * CONFIGURAÇÃO CENTRAL DO SITE
 * --------------------------------------------------------------------
 * Este é o único arquivo que precisa ser editado para atualizar dados
 * de contato, endereço, redes sociais, horários e links de agendamento.
 *
 * Textos entre colchetes — ex.: [CRISTIANE_WHATSAPP] — são PLACEHOLDERS
 * e devem ser substituídos pelas informações reais antes da publicação.
 * ====================================================================
 */

export const siteConfig = {
  /* ---------------------------------------------------------------- */
  /* Identidade                                                        */
  /* ---------------------------------------------------------------- */
  name: 'Cristiane Rosa',
  shortName: 'Cristiane Rosa',
  role: 'Especialista em Estética Avançada e Cosmetologia',
  tagline:
    'Estética avançada, cuidado individualizado e conhecimento aplicado para transformar resultados e elevar a confiança.',
  description:
    'Conheça os serviços, protocolos, cursos e mentorias de Cristiane Rosa. Agende sua avaliação estética e encontre a experiência mais adequada para seus objetivos.',

  /* Arquivo do logotipo em /public. Substitua por [CRISTIANE_LOGO]. */
  logo: '/images/logo-cristiane-rosa.svg',
  logoAlt: 'Cristiane Rosa — Estética Avançada e Cosmetologia',

  /* Retrato profissional. Substitua por [CRISTIANE_PROFESSIONAL_PHOTO]. */
  portrait: '/images/placeholder-portrait.svg',
  portraitAlt:
    'Retrato profissional de Cristiane Rosa no espaço de atendimento — [CRISTIANE_PROFESSIONAL_PHOTO]',

  /* URL canônica do site (sobrescrita por NEXT_PUBLIC_SITE_URL). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.cristianerosa.com.br',
  ogImage: '/images/og-cristiane-rosa.svg',

  /* ---------------------------------------------------------------- */
  /* Contato                                                           */
  /* ---------------------------------------------------------------- */
  contact: {
    /* Número em formato internacional, apenas dígitos. [CRISTIANE_WHATSAPP] */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '5500000000000',
    whatsappDisplay: '[CRISTIANE_WHATSAPP]',
    phoneDisplay: '[CRISTIANE_WHATSAPP]',
    email: '[CRISTIANE_EMAIL]',
    instagram: 'https://instagram.com/', // [CRISTIANE_INSTAGRAM]
    instagramHandle: '[CRISTIANE_INSTAGRAM]',
  },

  /* ---------------------------------------------------------------- */
  /* Endereço e localização                                            */
  /* ---------------------------------------------------------------- */
  address: {
    /* [CRISTIANE_ADDRESS] */
    label: '[CRISTIANE_ADDRESS]',
    street: '[CRISTIANE_ADDRESS] — Rua e número',
    district: 'Bairro',
    city: 'Cidade',
    state: 'UF',
    postalCode: '00000-000',
    country: 'BR',
    /* [CRISTIANE_GOOGLE_MAPS_URL] */
    mapsUrl: 'https://maps.google.com/',
    /* Incorporação do mapa (Google Maps > Compartilhar > Incorporar um mapa). */
    mapsEmbedUrl: '',
    notes: {
      parking: 'Informar orientações de estacionamento.',
      accessibility: 'Informar condições de acessibilidade do espaço.',
    },
  },

  /* ---------------------------------------------------------------- */
  /* Horários de atendimento — [CRISTIANE_BUSINESS_HOURS]              */
  /* ---------------------------------------------------------------- */
  businessHours: [
    { days: 'Segunda a sexta', hours: '09h00 às 19h00' },
    { days: 'Sábado', hours: '09h00 às 14h00' },
    { days: 'Domingo e feriados', hours: 'Fechado' },
  ],

  /* ---------------------------------------------------------------- */
  /* Agendamento                                                       */
  /* ---------------------------------------------------------------- */
  booking: {
    /**
     * [CRISTIANE_GOOGLE_CALENDAR_OR_BOOKING_URL]
     * Preencha NEXT_PUBLIC_CALCOM_URL **ou** NEXT_PUBLIC_CALENDLY_URL.
     * Sem nenhuma das duas, o site exibe o formulário interno de
     * solicitação de horário (fallback) — nada quebra.
     */
    calComUrl: process.env.NEXT_PUBLIC_CALCOM_URL ?? '',
    calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? '',
    /* Antecedência mínima e limite máximo comunicados ao visitante. */
    minimumNoticeHours: 24,
    advanceBookingDays: 60,
    /* [CRISTIANE_CANCELLATION_POLICY] */
    cancellationPolicy:
      'Cancelamentos e reagendamentos podem ser solicitados com até 24 horas de antecedência pelo WhatsApp. [CRISTIANE_CANCELLATION_POLICY]',
  },

  /* ---------------------------------------------------------------- */
  /* Hotmart                                                           */
  /* ---------------------------------------------------------------- */
  hotmart: {
    /* Link da área de alunos da Hotmart (login do estudante). */
    studentAreaUrl: 'https://consumer.hotmart.com/login',
    /* Parâmetros UTM aplicados automaticamente aos botões de checkout. */
    defaultUtm: {
      utm_source: 'site',
      utm_medium: 'catalogo',
    },
    /* Parâmetro de afiliado, quando aplicável. Ex.: 'sck=parceria'. */
    affiliateParam: '' as string,
  },

  /* ---------------------------------------------------------------- */
  /* Credenciais e diferenciais — [CRISTIANE_CERTIFICATIONS]           */
  /* ---------------------------------------------------------------- */
  credentials: [
    'Especialista em Estética Avançada e Cosmetologia',
    '[CRISTIANE_CERTIFICATIONS] — formação principal',
    '[CRISTIANE_CERTIFICATIONS] — certificação complementar',
    '[CRISTIANE_YEARS_OF_EXPERIENCE] de atuação profissional',
  ],

  trustIndicators: [
    { title: 'Atendimento individualizado', description: 'Cada pessoa recebe um plano próprio.' },
    { title: 'Protocolos personalizados', description: 'Definidos a partir da avaliação.' },
    { title: 'Formação especializada', description: 'Estética avançada e cosmetologia.' },
    { title: 'Acompanhamento profissional', description: 'Evolução observada ao longo da jornada.' },
  ],

  /* ---------------------------------------------------------------- */
  /* Analytics                                                         */
  /* ---------------------------------------------------------------- */
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '',
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? '',
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '',
  },

  /* ---------------------------------------------------------------- */
  /* Jurídico                                                          */
  /* ---------------------------------------------------------------- */
  legal: {
    companyName: 'Cristiane Rosa',
    /* Preencha quando houver CNPJ. */
    document: '',
    copyright: `© ${new Date().getFullYear()} Cristiane Rosa. Todos os direitos reservados.`,
  },
} as const

export type SiteConfig = typeof siteConfig

/* ------------------------------------------------------------------ */
/* Navegação                                                           */
/* ------------------------------------------------------------------ */

export const mainNav = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Procedimentos', href: '/procedimentos' },
  { label: 'Resultados', href: '/resultados' },
  { label: 'Cursos', href: '/cursos' },
  { label: 'Mentoria', href: '/mentoria' },
  { label: 'Contato', href: '/contato' },
] as const

export const legalNav = [
  { label: 'Política de Privacidade', href: '/politicas/privacidade' },
  { label: 'Termos de Uso', href: '/politicas/termos' },
  { label: 'Política de Cookies', href: '/politicas/cookies' },
  { label: 'Cancelamento e Reagendamento', href: '/politicas/cancelamento' },
  { label: 'Compra de Cursos', href: '/politicas/compras' },
  { label: 'Uso de Imagem e Depoimentos', href: '/politicas/imagem' },
] as const

/* Barra fixa inferior do mobile. */
export const mobileBarNav = [
  { label: 'Início', href: '/', icon: 'home' as const },
  { label: 'Procedimentos', href: '/procedimentos', icon: 'sparkle' as const },
  { label: 'Agendar', href: '/agendamento', icon: 'calendar' as const, emphasis: true },
  { label: 'Cursos', href: '/cursos', icon: 'play' as const },
  { label: 'Contato', href: '/contato', icon: 'chat' as const },
] as const
