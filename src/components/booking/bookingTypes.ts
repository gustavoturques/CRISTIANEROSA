import { services } from '@/data/services'

/**
 * ====================================================================
 * TIPOS DE AGENDAMENTO
 * --------------------------------------------------------------------
 * `requiresApproval: true` significa que o visitante NÃO consegue marcar
 * o horário diretamente: a solicitação passa por confirmação. É o que
 * garante a regra "procedimento só depois da avaliação".
 * ====================================================================
 */

export interface BookingType {
  id: string
  label: string
  description: string
  duration: string
  requiresApproval: boolean
  /** Quando true, só aparece para quem já realizou a avaliação. */
  returningOnly: boolean
}

export const bookingTypes: BookingType[] = [
  {
    id: 'avaliacao-estetica',
    label: 'Avaliação estética',
    description: 'Primeiro encontro para entender necessidades, características e objetivos.',
    duration: 'Aproximadamente 50 minutos',
    requiresApproval: false,
    returningOnly: false,
  },
  {
    id: 'retorno',
    label: 'Retorno',
    description: 'Reavaliação de quem já iniciou o acompanhamento.',
    duration: 'Aproximadamente 30 minutos',
    requiresApproval: false,
    returningOnly: true,
  },
  {
    id: 'procedimento',
    label: 'Procedimento',
    description:
      'Disponível para quem já realizou a avaliação e teve o protocolo liberado.',
    duration: 'Conforme o protocolo definido',
    requiresApproval: true,
    returningOnly: true,
  },
  {
    id: 'mentoria-presencial',
    label: 'Mentoria presencial',
    description: 'Encontro presencial de acompanhamento profissional individual.',
    duration: 'Conforme o formato contratado',
    requiresApproval: true,
    returningOnly: false,
  },
  {
    id: 'orientacao-profissional',
    label: 'Consulta de orientação profissional',
    description: 'Conversa direcionada a profissionais da área sobre carreira e prática.',
    duration: 'Aproximadamente 45 minutos',
    requiresApproval: true,
    returningOnly: false,
  },
]

export function getBookingType(id: string): BookingType | undefined {
  return bookingTypes.find((type) => type.id === id)
}

/** Interesses oferecidos no formulário, derivados do catálogo de serviços. */
export const bookingInterests = [
  ...services.map((service) => service.name),
  'Ainda não sei — quero orientação',
]

/** Estados possíveis de um agendamento. */
export const appointmentStates = [
  { id: 'aguardando', label: 'Aguardando confirmação' },
  { id: 'confirmado', label: 'Confirmado' },
  { id: 'reagendado', label: 'Reagendado' },
  { id: 'cancelado', label: 'Cancelado' },
  { id: 'concluido', label: 'Concluído' },
] as const

export type AppointmentState = (typeof appointmentStates)[number]['id']
