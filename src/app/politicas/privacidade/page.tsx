import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Política de Privacidade',
  description:
    'Como os dados pessoais informados no site de Cristiane Rosa são coletados, utilizados e protegidos.',
  path: '/politicas/privacidade',
})

export default function PrivacidadePage() {
  return (
    <LegalPage
      eyebrow="Políticas e termos"
      title="Política de Privacidade"
      path="/politicas/privacidade"
      updatedAt="[Informar data]"
      intro="Esta política descreve quais dados pessoais são coletados neste site, com qual finalidade e por quanto tempo são mantidos."
      sections={[
        {
          title: '1. Quais dados coletamos',
          paragraphs: [
            'Coletamos apenas os dados necessários para atender à finalidade de cada formulário. Nenhum campo público solicita informações de saúde.',
          ],
          list: [
            'Agendamento: nome, telefone/WhatsApp, e-mail, data e horário de preferência, interesse principal e mensagem opcional.',
            'Candidatura à mentoria: nome, WhatsApp, e-mail, cidade, experiência profissional, área de atuação e expectativas.',
            'Contato: nome, e-mail, telefone (opcional), assunto e mensagem.',
            'Dados de navegação, quando houver consentimento para cookies de medição.',
          ],
        },
        {
          title: '2. Para que usamos os dados',
          list: [
            'Confirmar, organizar e comunicar agendamentos.',
            'Analisar candidaturas à mentoria e retornar com as próximas etapas.',
            'Responder mensagens enviadas pelos canais de contato.',
            'Entender de forma agregada como o site é utilizado, quando autorizado.',
          ],
        },
        {
          title: '3. Dados sensíveis de saúde',
          paragraphs: [
            'Informações relacionadas a saúde não são solicitadas em formulários públicos. Esses dados, quando necessários, são coletados exclusivamente durante o atendimento presencial, por processo próprio e protegido, com a finalidade específica de conduzir o cuidado com segurança.',
            'Pedimos que não sejam incluídas informações de saúde nos campos livres do site.',
          ],
        },
        {
          title: '4. Compartilhamento',
          paragraphs: [
            'Os dados não são vendidos nem cedidos para finalidades comerciais de terceiros. O compartilhamento ocorre apenas com prestadores de serviço necessários à operação:',
          ],
          list: [
            'Plataforma de agendamento sincronizada com a agenda profissional (ex.: Cal.com ou Calendly, integrados ao Google Calendar).',
            'Hotmart, responsável pelo processamento de pagamentos e pela entrega dos cursos, sob a política de privacidade da própria plataforma.',
            'Serviços de hospedagem e de medição de audiência, quando autorizados.',
          ],
        },
        {
          title: '5. Por quanto tempo mantemos',
          paragraphs: [
            'Os dados são mantidos pelo tempo necessário ao cumprimento da finalidade que motivou a coleta e às obrigações legais aplicáveis. [Informar prazos de retenção adotados]',
          ],
        },
        {
          title: '6. Seus direitos',
          paragraphs: [
            'Você pode solicitar, a qualquer momento, confirmação do tratamento, acesso, correção, portabilidade, anonimização ou exclusão dos seus dados, além de revogar consentimentos concedidos.',
            'As solicitações podem ser feitas pelos canais de contato informados ao final desta página e são respondidas dentro dos prazos legais.',
          ],
        },
        {
          title: '7. Segurança',
          paragraphs: [
            'Adotamos medidas técnicas e organizacionais para proteger os dados contra acesso não autorizado, perda ou divulgação indevida. Chaves de integração e credenciais são armazenadas apenas no ambiente de servidor, nunca no navegador.',
          ],
        },
        {
          title: '8. Alterações desta política',
          paragraphs: [
            'Esta política pode ser atualizada para refletir mudanças nos serviços ou na legislação. A data de última atualização é sempre indicada no início do documento.',
          ],
        },
      ]}
    />
  )
}
