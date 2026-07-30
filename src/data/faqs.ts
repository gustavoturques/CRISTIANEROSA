/**
 * ====================================================================
 * DÚVIDAS FREQUENTES
 * --------------------------------------------------------------------
 * As respostas alimentam a página /duvidas, a seção de FAQ da home e o
 * schema FAQPage (SEO). Edite livremente — não invente políticas que
 * ainda não foram definidas.
 * ====================================================================
 */

export interface Faq {
  question: string
  answer: string
  group: 'atendimento' | 'agendamento' | 'mentoria' | 'cursos' | 'geral'
}

export const faqs: Faq[] = [
  {
    group: 'atendimento',
    question: 'Como funciona a avaliação estética?',
    answer:
      'A avaliação é o primeiro encontro. Nele são compreendidos o histórico, a rotina de cuidados, as características individuais e os objetivos de cada pessoa. A partir dessa leitura, é apresentado um plano de acompanhamento com etapas e orientações claras.',
  },
  {
    group: 'agendamento',
    question: 'Posso agendar um procedimento sem avaliação?',
    answer:
      'Alguns protocolos exigem avaliação prévia para verificar a indicação e alinhar expectativas com segurança. Esses serviços aparecem identificados no catálogo e só ficam disponíveis para agendamento direto após a avaliação.',
  },
  {
    group: 'atendimento',
    question: 'Como escolho o protocolo mais adequado?',
    answer:
      'Essa escolha não precisa ser feita sozinha. O caminho recomendado é agendar a avaliação: é nela que o protocolo é definido de forma individual, considerando as suas características e os seus objetivos.',
  },
  {
    group: 'agendamento',
    question: 'Como funciona o cancelamento ou reagendamento?',
    answer:
      'Cancelamentos e reagendamentos podem ser solicitados com antecedência pelo WhatsApp. As condições completas estão descritas na Política de Cancelamento e Reagendamento. [CRISTIANE_CANCELLATION_POLICY]',
  },
  {
    group: 'atendimento',
    question: 'Onde acontecem os atendimentos?',
    answer:
      'Os atendimentos acontecem no espaço presencial, no endereço informado na página de contato. O mapa e as orientações de chegada estão disponíveis na seção de localização. [CRISTIANE_ADDRESS]',
  },
  {
    group: 'mentoria',
    question: 'Como funciona a mentoria presencial?',
    answer:
      'A mentoria presencial é um acompanhamento profissional individual ou em grupo reduzido. O processo começa por uma candidatura, para que o formato e os objetivos sejam avaliados antes da confirmação da vaga. [CRISTIANE_MENTORSHIP_DETAILS]',
  },
  {
    group: 'cursos',
    question: 'Como recebo acesso às videoaulas?',
    answer:
      'Após a confirmação do pagamento, o acesso é enviado pela Hotmart para o e-mail utilizado na compra. As aulas são assistidas na área de alunos da própria Hotmart — este site não hospeda o conteúdo.',
  },
  {
    group: 'cursos',
    question: 'As aulas ficam disponíveis por quanto tempo?',
    answer:
      'O período de acesso é o informado na página de checkout da Hotmart no momento da compra. Cada formação pode ter uma condição própria, indicada na respectiva página do curso.',
  },
  {
    group: 'cursos',
    question: 'Os cursos oferecem certificado?',
    answer:
      'A emissão de certificado é indicada individualmente na página de cada formação. Quando não houver essa informação, significa que a condição ainda não foi confirmada.',
  },
  {
    group: 'cursos',
    question: 'O pagamento dos cursos é realizado pelo site?',
    answer:
      'Não. O pagamento é processado com segurança pela Hotmart. O site apresenta o conteúdo e direciona para o checkout oficial da plataforma.',
  },
  {
    group: 'geral',
    question: 'Como entrar em contato em caso de dúvidas?',
    answer:
      'O WhatsApp é o canal de suporte para dúvidas. Para marcar um horário, prefira o agendamento online — ele mostra a disponibilidade real e confirma a solicitação sem espera.',
  },
]

export function getFaqsByGroup(group: Faq['group']): Faq[] {
  return faqs.filter((faq) => faq.group === group)
}

/** Perguntas exibidas na home (resumo). */
export const homeFaqs: Faq[] = faqs.filter((faq) =>
  [
    'Como funciona a avaliação estética?',
    'Posso agendar um procedimento sem avaliação?',
    'Como funciona a mentoria presencial?',
    'Como recebo acesso às videoaulas?',
    'Como funciona o cancelamento ou reagendamento?',
  ].includes(faq.question),
)
