import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'
import { siteConfig } from '@/data/site-config'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Política de Cancelamento e Reagendamento',
  description:
    'Regras para cancelar ou remarcar um horário agendado com Cristiane Rosa.',
  path: '/politicas/cancelamento',
})

export default function CancelamentoPage() {
  return (
    <LegalPage
      eyebrow="Políticas e termos"
      title="Cancelamento e Reagendamento"
      path="/politicas/cancelamento"
      updatedAt="[Informar data]"
      intro="Estas regras existem para respeitar o tempo reservado a cada pessoa e manter a agenda organizada para todos."
      sections={[
        {
          title: '1. Antecedência para cancelar ou remarcar',
          paragraphs: [
            `Solicitações de cancelamento ou reagendamento devem ser feitas com no mínimo ${siteConfig.booking.minimumNoticeHours} horas de antecedência, pelo WhatsApp informado no site.`,
            siteConfig.booking.cancellationPolicy,
          ],
        },
        {
          title: '2. Ausência sem aviso',
          paragraphs: [
            'O não comparecimento sem aviso prévio ocupa um horário que poderia ser oferecido a outra pessoa. [Informar a regra adotada para faltas sem aviso]',
          ],
        },
        {
          title: '3. Atrasos',
          paragraphs: [
            'Em caso de atraso, o atendimento pode precisar ser reduzido para não comprometer os horários seguintes. Acima de determinado tempo, pode ser necessário remarcar. [Informar o limite de tolerância adotado]',
          ],
        },
        {
          title: '4. Reagendamento por parte da profissional',
          paragraphs: [
            'Caso um imprevisto exija a remarcação por parte da profissional, o aviso é feito o quanto antes e uma nova data é oferecida com prioridade.',
          ],
        },
        {
          title: '5. Estados de um agendamento',
          list: [
            'Aguardando confirmação: solicitação recebida e em validação.',
            'Confirmado: horário reservado na agenda.',
            'Reagendado: data ou horário alterados de comum acordo.',
            'Cancelado: reserva desfeita.',
            'Concluído: atendimento realizado.',
          ],
        },
        {
          title: '6. Sinal ou pagamento antecipado',
          paragraphs: [
            '[Informar se há cobrança de sinal para reserva de horário e as condições de devolução]',
          ],
        },
      ]}
    />
  )
}
