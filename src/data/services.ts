/**
 * ====================================================================
 * SERVIÇOS E PROCEDIMENTOS — [CRISTIANE_SERVICE_LIST]
 * --------------------------------------------------------------------
 * Para adicionar um serviço, copie um objeto do array `services`,
 * troque o `slug` (precisa ser único, sem acento e sem espaço) e
 * atualize os textos. A página individual é gerada automaticamente
 * em /procedimentos/[slug].
 *
 * `requiresEvaluation: true` faz o serviço aparecer no agendamento
 * apenas como "avaliação prévia" — o visitante não consegue marcar o
 * procedimento diretamente.
 * ====================================================================
 */

export const serviceCategories = [
  { id: 'facial', label: 'Estética facial' },
  { id: 'corporal', label: 'Estética corporal' },
  { id: 'cosmetologia', label: 'Cosmetologia' },
  { id: 'personalizado', label: 'Protocolos personalizados' },
  { id: 'complementar', label: 'Cuidados complementares' },
] as const

export type ServiceCategoryId = (typeof serviceCategories)[number]['id']

export interface Service {
  slug: string
  name: string
  category: ServiceCategoryId
  shortDescription: string
  objective: string
  /** Duração aproximada informada ao visitante. */
  duration: string
  /** Quando true, exige avaliação prévia antes do agendamento direto. */
  requiresEvaluation: boolean
  image: string
  imageAlt: string
  overview: string[]
  suitableFor: string[]
  benefits: string[]
  consultation: string[]
  preparation: string[]
  aftercare: string[]
  faqs: { question: string; answer: string }[]
  disclaimer: string
}

const defaultDisclaimer =
  'As informações desta página têm caráter informativo e não substituem uma avaliação profissional individual. A indicação, a quantidade de sessões e os resultados variam conforme as características, o histórico e os objetivos de cada pessoa.'

export const services: Service[] = [
  {
    slug: 'avaliacao-estetica-personalizada',
    name: 'Avaliação estética personalizada',
    category: 'personalizado',
    shortDescription:
      'Primeiro encontro dedicado a entender necessidades, características e objetivos antes de qualquer protocolo.',
    objective: 'Definir com clareza o plano de cuidado mais adequado para cada pessoa.',
    duration: 'Aproximadamente 50 minutos',
    requiresEvaluation: false,
    image: '/images/placeholder-service-1.svg',
    imageAlt: 'Ambiente de avaliação estética — imagem ilustrativa a ser substituída',
    overview: [
      'A avaliação é o ponto de partida de todo atendimento. É nesse encontro que são compreendidos o histórico, a rotina de cuidados, as características individuais e os objetivos de cada pessoa.',
      'A partir dessa leitura, é construído um plano de acompanhamento com etapas, expectativas e orientações apresentadas de forma transparente.',
    ],
    suitableFor: [
      'Quem deseja iniciar um cuidado estético com orientação profissional',
      'Quem já realizou procedimentos e busca uma nova estratégia',
      'Quem tem dúvidas sobre qual protocolo faz sentido para o seu caso',
    ],
    benefits: [
      'Compreensão clara das necessidades individuais',
      'Plano de cuidado construído sob medida',
      'Orientações de cuidado domiciliar',
      'Definição conjunta de expectativas realistas',
    ],
    consultation: [
      'Conversa inicial sobre histórico, rotina e objetivos',
      'Análise das características individuais',
      'Apresentação das possibilidades de protocolo',
      'Definição das próximas etapas e do acompanhamento',
    ],
    preparation: [
      'Traga informações sobre os produtos que utiliza atualmente',
      'Informe procedimentos realizados recentemente',
      'Prefira comparecer sem maquiagem, quando possível',
    ],
    aftercare: [
      'Você recebe um resumo das orientações discutidas',
      'As próximas sessões são agendadas conforme o plano definido',
      'Dúvidas pontuais podem ser esclarecidas pelo WhatsApp',
    ],
    faqs: [
      {
        question: 'A avaliação já inclui algum procedimento?',
        answer:
          'A avaliação é um atendimento dedicado à análise e ao planejamento. Quando houver possibilidade de iniciar um protocolo no mesmo dia, isso é informado durante o encontro.',
      },
      {
        question: 'Preciso levar exames?',
        answer:
          'Não é obrigatório. Caso possua informações relevantes sobre saúde ou tratamentos em andamento, leve-as para que sejam consideradas no planejamento.',
      },
    ],
    disclaimer: defaultDisclaimer,
  },
  {
    slug: 'limpeza-e-revitalizacao-da-pele',
    name: 'Limpeza e revitalização da pele',
    category: 'facial',
    shortDescription:
      'Protocolo de higienização profunda e revitalização, adaptado às características de cada pele.',
    objective: 'Promover higienização cuidadosa e sensação de pele saudável e revitalizada.',
    duration: 'Aproximadamente 60 minutos',
    requiresEvaluation: false,
    image: '/images/placeholder-service-2.svg',
    imageAlt: 'Protocolo facial de limpeza e revitalização — imagem ilustrativa',
    overview: [
      'Um protocolo estruturado em etapas de higienização, preparo e finalização, sempre ajustado à sensibilidade e às necessidades observadas na avaliação.',
      'A escolha dos ativos e a intensidade de cada etapa são definidas individualmente.',
    ],
    suitableFor: [
      'Quem busca uma rotina de cuidado profissional periódica',
      'Peles com aspecto congestionado ou sem viço',
      'Quem deseja iniciar cuidados com acompanhamento',
    ],
    benefits: [
      'Higienização cuidadosa e profissional',
      'Sensação imediata de conforto e frescor',
      'Preparo da pele para os cuidados domiciliares',
      'Orientação sobre produtos adequados ao seu caso',
    ],
    consultation: [
      'Análise das condições da pele no dia do atendimento',
      'Definição das etapas e dos ativos utilizados',
      'Execução do protocolo em ambiente controlado',
      'Orientações de cuidado pós-atendimento',
    ],
    preparation: [
      'Evite exposição solar intensa nos dias anteriores',
      'Comparecer sem maquiagem facilita o atendimento',
      'Informe uso recente de ácidos ou outros ativos',
    ],
    aftercare: [
      'Utilize protetor solar conforme orientação',
      'Evite exposição solar direta nas horas seguintes',
      'Siga a rotina de produtos indicada no atendimento',
    ],
    faqs: [
      {
        question: 'Com que frequência devo repetir?',
        answer:
          'A periodicidade é definida individualmente durante a avaliação, considerando as características da sua pele e a resposta ao protocolo.',
      },
      {
        question: 'A pele pode ficar avermelhada depois?',
        answer:
          'Reações leves e temporárias podem ocorrer e são informadas antes do atendimento. Todas as orientações de cuidado posterior são entregues ao final da sessão.',
      },
    ],
    disclaimer: defaultDisclaimer,
  },
  {
    slug: 'protocolos-para-textura-e-luminosidade',
    name: 'Protocolos para textura e luminosidade',
    category: 'facial',
    shortDescription:
      'Sequência de cuidados voltada ao aspecto de uniformidade, viço e qualidade da pele.',
    objective: 'Trabalhar o aspecto de textura e luminosidade de forma gradual e acompanhada.',
    duration: 'A definir conforme o protocolo',
    requiresEvaluation: true,
    image: '/images/placeholder-service-3.svg',
    imageAlt: 'Protocolo facial para textura e luminosidade — imagem ilustrativa',
    overview: [
      'Protocolos conduzidos em sessões, com progressão planejada e reavaliação periódica.',
      'Por envolver ativos e recursos específicos, exigem avaliação prévia para verificar a adequação ao seu caso.',
    ],
    suitableFor: [
      'Quem percebe irregularidade de textura',
      'Quem busca aspecto de pele mais uniforme',
      'Quem pode manter uma sequência de sessões com acompanhamento',
    ],
    benefits: [
      'Plano progressivo com etapas definidas',
      'Acompanhamento da evolução entre sessões',
      'Ajuste do protocolo conforme a resposta observada',
      'Integração com a rotina de cuidados domiciliares',
    ],
    consultation: [
      'Avaliação prévia obrigatória',
      'Definição do número estimado de sessões',
      'Alinhamento de expectativas e intervalos',
      'Registro fotográfico mediante autorização',
    ],
    preparation: [
      'Suspenda ativos específicos conforme orientação prévia',
      'Evite exposição solar nos dias que antecedem a sessão',
      'Informe qualquer alteração no seu estado de saúde',
    ],
    aftercare: [
      'Uso rigoroso de proteção solar',
      'Seguir a rotina domiciliar indicada',
      'Respeitar o intervalo definido entre as sessões',
    ],
    faqs: [
      {
        question: 'Posso agendar diretamente sem avaliação?',
        answer:
          'Não. Este protocolo exige avaliação prévia para verificar a indicação, definir parâmetros e alinhar expectativas com segurança.',
      },
      {
        question: 'Quantas sessões são necessárias?',
        answer:
          'A quantidade é estimada na avaliação e pode ser ajustada ao longo do acompanhamento, conforme a resposta individual.',
      },
    ],
    disclaimer: defaultDisclaimer,
  },
  {
    slug: 'cuidados-para-sinais-do-tempo',
    name: 'Cuidados para sinais do tempo',
    category: 'facial',
    shortDescription:
      'Acompanhamento voltado ao cuidado com firmeza, hidratação e qualidade da pele ao longo do tempo.',
    objective: 'Cuidar da pele com naturalidade, respeitando as características de cada pessoa.',
    duration: 'A definir conforme o protocolo',
    requiresEvaluation: true,
    image: '/images/placeholder-service-4.svg',
    imageAlt: 'Cuidados estéticos para sinais do tempo — imagem ilustrativa',
    overview: [
      'Um acompanhamento contínuo, pensado para quem busca cuidar da pele de forma consistente e sem exageros.',
      'O plano combina protocolos em consultório e orientação domiciliar, com reavaliações periódicas.',
    ],
    suitableFor: [
      'Quem deseja cuidar da pele de forma preventiva e contínua',
      'Quem busca resultados naturais e progressivos',
      'Quem valoriza acompanhamento profissional de longo prazo',
    ],
    benefits: [
      'Plano de cuidado contínuo e realista',
      'Orientação sobre rotina domiciliar',
      'Reavaliações periódicas programadas',
      'Foco em naturalidade e consistência',
    ],
    consultation: [
      'Avaliação prévia obrigatória',
      'Construção do plano de acompanhamento',
      'Definição de metas realistas',
      'Agenda de reavaliações',
    ],
    preparation: [
      'Leve a lista de produtos que utiliza atualmente',
      'Informe procedimentos realizados nos últimos meses',
      'Evite exposição solar intensa antes das sessões',
    ],
    aftercare: [
      'Manutenção da rotina domiciliar orientada',
      'Proteção solar diária',
      'Comparecimento às reavaliações programadas',
    ],
    faqs: [
      {
        question: 'Os resultados são permanentes?',
        answer:
          'Os cuidados estéticos acompanham um processo natural e contínuo. A manutenção é parte do plano e é discutida de forma transparente na avaliação.',
      },
      {
        question: 'Em quanto tempo percebo diferença?',
        answer:
          'Varia conforme as características individuais, a constância do acompanhamento e a rotina domiciliar. Estimativas realistas são apresentadas na avaliação.',
      },
    ],
    disclaimer: defaultDisclaimer,
  },
  {
    slug: 'protocolos-corporais-personalizados',
    name: 'Protocolos corporais personalizados',
    category: 'corporal',
    shortDescription:
      'Planos corporais construídos individualmente, com etapas, frequência e acompanhamento definidos.',
    objective: 'Estruturar um cuidado corporal coerente com os objetivos e a rotina de cada pessoa.',
    duration: 'A definir conforme o protocolo',
    requiresEvaluation: true,
    image: '/images/placeholder-service-5.svg',
    imageAlt: 'Protocolo corporal personalizado — imagem ilustrativa',
    overview: [
      'Os protocolos corporais são definidos após avaliação, considerando região de interesse, histórico e disponibilidade para o acompanhamento.',
      'O plano é apresentado com número estimado de sessões, intervalos e orientações complementares.',
    ],
    suitableFor: [
      'Quem busca um plano corporal estruturado',
      'Quem consegue manter constância nas sessões',
      'Quem prefere acompanhamento com reavaliações',
    ],
    benefits: [
      'Plano corporal individualizado',
      'Etapas e intervalos definidos com clareza',
      'Acompanhamento da evolução',
      'Orientações complementares de cuidado',
    ],
    consultation: [
      'Avaliação prévia obrigatória',
      'Definição das regiões e das etapas',
      'Estimativa de sessões e intervalos',
      'Alinhamento de expectativas',
    ],
    preparation: [
      'Prefira roupas confortáveis no dia da sessão',
      'Mantenha boa hidratação',
      'Informe qualquer condição de saúde relevante',
    ],
    aftercare: [
      'Siga as orientações entregues ao final da sessão',
      'Respeite os intervalos definidos',
      'Comunique qualquer desconforto observado',
    ],
    faqs: [
      {
        question: 'É possível combinar protocolos faciais e corporais?',
        answer:
          'Sim, quando houver indicação. A combinação é planejada na avaliação para respeitar intervalos e a resposta individual.',
      },
      {
        question: 'Preciso de acompanhamento de outros profissionais?',
        answer:
          'Em alguns casos, orientações complementares de outros profissionais podem ser recomendadas. Isso é informado de forma transparente durante a avaliação.',
      },
    ],
    disclaimer: defaultDisclaimer,
  },
  {
    slug: 'cosmetologia-aplicada',
    name: 'Cosmetologia aplicada',
    category: 'cosmetologia',
    shortDescription:
      'Seleção técnica de ativos e construção de rotina domiciliar com base nas necessidades reais da sua pele.',
    objective: 'Transformar a rotina de cuidados em casa em uma extensão do protocolo profissional.',
    duration: 'Aproximadamente 40 minutos',
    requiresEvaluation: false,
    image: '/images/placeholder-service-6.svg',
    imageAlt: 'Cosmetologia aplicada e seleção de ativos — imagem ilustrativa',
    overview: [
      'A cosmetologia aplicada organiza o cuidado domiciliar: quais produtos usar, em qual ordem, com qual frequência e por quê.',
      'O objetivo é simplificar a rotina e torná-la sustentável, evitando combinações inadequadas.',
    ],
    suitableFor: [
      'Quem tem dúvidas sobre a própria rotina de produtos',
      'Quem acumulou produtos sem orientação profissional',
      'Quem deseja potencializar o resultado dos protocolos em consultório',
    ],
    benefits: [
      'Rotina domiciliar clara e organizada',
      'Escolha de ativos com critério técnico',
      'Redução de combinações inadequadas',
      'Melhor aproveitamento dos atendimentos presenciais',
    ],
    consultation: [
      'Análise dos produtos utilizados atualmente',
      'Definição da rotina de manhã e noite',
      'Orientação sobre frequência dos ativos',
      'Entrega do plano de cuidado domiciliar',
    ],
    preparation: [
      'Leve fotos ou a lista dos produtos que utiliza',
      'Anote dúvidas sobre a sua rotina',
      'Informe reações anteriores a produtos',
    ],
    aftercare: [
      'Introduza os ativos conforme a ordem indicada',
      'Observe a resposta da pele nas primeiras semanas',
      'Reavalie a rotina no intervalo combinado',
    ],
    faqs: [
      {
        question: 'Preciso trocar todos os meus produtos?',
        answer:
          'Não necessariamente. Sempre que possível, a rotina é construída aproveitando o que você já utiliza e ajustando o que for necessário.',
      },
      {
        question: 'Os produtos são vendidos no atendimento?',
        answer:
          'A orientação é técnica e independente. Informações sobre disponibilidade de produtos são passadas diretamente no atendimento.',
      },
    ],
    disclaimer: defaultDisclaimer,
  },
  {
    slug: 'acompanhamento-estetico-individual',
    name: 'Acompanhamento estético individual',
    category: 'complementar',
    shortDescription:
      'Plano contínuo com reavaliações programadas para acompanhar a evolução ao longo do tempo.',
    objective: 'Sustentar resultados com constância, ajuste de protocolo e acompanhamento próximo.',
    duration: 'Programa contínuo',
    requiresEvaluation: true,
    image: '/images/placeholder-service-7.svg',
    imageAlt: 'Acompanhamento estético individual — imagem ilustrativa',
    overview: [
      'Um formato pensado para quem prefere continuidade: sessões planejadas, reavaliações periódicas e ajustes de rota conforme a resposta observada.',
      'É a forma mais próxima de acompanhamento oferecida no atendimento.',
    ],
    suitableFor: [
      'Quem busca constância e não apenas sessões isoladas',
      'Quem já realizou a avaliação inicial',
      'Quem deseja manter resultados ao longo do tempo',
    ],
    benefits: [
      'Continuidade planejada',
      'Reavaliações em intervalos definidos',
      'Ajuste do protocolo conforme a evolução',
      'Canal direto para dúvidas do acompanhamento',
    ],
    consultation: [
      'Avaliação prévia obrigatória',
      'Definição do formato e da periodicidade',
      'Agenda das sessões e reavaliações',
      'Registro da evolução mediante autorização',
    ],
    preparation: [
      'Mantenha a rotina domiciliar orientada',
      'Anote observações entre as sessões',
      'Confirme os horários com antecedência',
    ],
    aftercare: [
      'Siga o plano acordado até a próxima reavaliação',
      'Comunique alterações relevantes de saúde ou rotina',
      'Reagende com antecedência mínima quando necessário',
    ],
    faqs: [
      {
        question: 'Existe fidelidade ou contrato?',
        answer:
          'As condições do acompanhamento são apresentadas de forma clara antes do início, sem cobranças ou compromissos que não tenham sido combinados.',
      },
      {
        question: 'Posso pausar o acompanhamento?',
        answer:
          'Sim. Pausas podem ser combinadas previamente, considerando os intervalos adequados de cada protocolo.',
      },
    ],
    disclaimer: defaultDisclaimer,
  },
]

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}

export function getCategoryLabel(id: ServiceCategoryId): string {
  return serviceCategories.find((category) => category.id === id)?.label ?? ''
}
