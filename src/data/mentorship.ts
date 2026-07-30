/**
 * ====================================================================
 * MENTORIA PRESENCIAL — [CRISTIANE_MENTORSHIP_DETAILS]
 * --------------------------------------------------------------------
 * Por se tratar de uma experiência de maior investimento, o fluxo
 * recomendado é CANDIDATURA antes do pagamento. O formulário da página
 * /mentoria envia os dados para a rota /api/mentoria.
 * ====================================================================
 */

export const mentorship = {
  eyebrow: 'MENTORIA PRESENCIAL',
  headline: 'Um dia inteiro dedicado à sua prática profissional.',
  subheadline:
    'Acompanhamento presencial individual para profissionais da estética que querem estruturar método, elevar o padrão de atendimento e ganhar segurança técnica.',

  transformation:
    'Sair da execução automática e passar a conduzir a própria prática com método, critério e clareza — do primeiro contato com o cliente ao acompanhamento do resultado.',

  forWhom: [
    'Profissionais da estética já atuantes que buscam aprofundamento',
    'Quem executa protocolos, mas sente insegurança ao planejá-los',
    'Quem deseja padronizar processos e elevar o próprio posicionamento',
    'Quem aprende melhor com acompanhamento presencial e prática dirigida',
  ],

  problemsSolved: [
    'Insegurança na hora de indicar e planejar protocolos',
    'Falta de padrão na condução dos atendimentos',
    'Dificuldade em comunicar valor e expectativas ao cliente',
    'Agenda desorganizada e excesso de atendimento manual',
    'Ausência de método para acompanhar a evolução dos casos',
  ],

  methodology: [
    {
      step: '01',
      title: 'Diagnóstico',
      description:
        'Antes do encontro, sua candidatura e seu contexto profissional são analisados para direcionar o conteúdo.',
    },
    {
      step: '02',
      title: 'Imersão presencial',
      description:
        'Um dia dedicado à prática dirigida, com observação, execução acompanhada e ajustes em tempo real.',
    },
    {
      step: '03',
      title: 'Estruturação',
      description:
        'Construção do seu método de avaliação, protocolo e acompanhamento, adaptado à sua realidade.',
    },
    {
      step: '04',
      title: 'Acompanhamento',
      description:
        'Período de suporte após o encontro para tirar dúvidas de aplicação. [CRISTIANE_MENTORSHIP_DETAILS]',
    },
  ],

  topics: [
    'Avaliação estética estruturada',
    'Critérios de indicação de protocolos',
    'Condução e padronização do atendimento',
    'Comunicação de expectativas e valor',
    'Organização de agenda e processos',
    'Registro e acompanhamento da evolução',
  ],

  details: {
    duration: '[CRISTIANE_MENTORSHIP_DETAILS] — duração',
    format: 'Presencial • individual ou grupo reduzido',
    location: '[CRISTIANE_ADDRESS]',
    groupOption: 'Consultar disponibilidade para formato em grupo reduzido',
    investment: 'Investimento apresentado após a análise da candidatura',
  },

  included: [
    'Encontro presencial com acompanhamento direto',
    'Material de apoio impresso e digital',
    '[CRISTIANE_MENTORSHIP_DETAILS] — demais itens inclusos',
  ],

  bonuses: [
    'Acesso a conteúdo complementar gravado',
    '[CRISTIANE_MENTORSHIP_DETAILS] — bônus confirmados',
  ],

  faqs: [
    {
      question: 'Preciso pagar para me candidatar?',
      answer:
        'Não. A candidatura é gratuita e serve para entender o seu momento profissional. O investimento e as condições são apresentados apenas depois dessa análise.',
    },
    {
      question: 'Quantas vagas existem?',
      answer:
        'O formato presencial é conduzido com número reduzido de participantes para preservar a qualidade do acompanhamento. A disponibilidade é informada no retorno da candidatura.',
    },
    {
      question: 'A mentoria acontece em qual cidade?',
      answer:
        'Os encontros presenciais acontecem no espaço de atendimento. [CRISTIANE_ADDRESS]',
    },
    {
      question: 'Existe formato online?',
      answer:
        'O foco é a experiência presencial. Caso haja interesse em formato online, indique isso na candidatura para que a possibilidade seja avaliada.',
    },
  ],
} as const

/** Áreas de atuação oferecidas no formulário de candidatura. */
export const mentorshipAreas = [
  'Estética facial',
  'Estética corporal',
  'Cosmetologia',
  'Atendimento e gestão',
  'Ainda estou começando',
  'Outra',
] as const

export const mentorshipExperienceLevels = [
  'Estudante',
  'Até 1 ano de atuação',
  'De 1 a 3 anos',
  'De 3 a 5 anos',
  'Mais de 5 anos',
] as const
