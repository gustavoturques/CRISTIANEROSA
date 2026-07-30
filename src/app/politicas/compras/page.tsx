import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Política de Compra de Cursos',
  description:
    'Condições de compra, acesso e reembolso dos cursos e videoaulas, processados pela Hotmart.',
  path: '/politicas/compras',
})

export default function ComprasPage() {
  return (
    <LegalPage
      eyebrow="Políticas e termos"
      title="Compra de Cursos"
      path="/politicas/compras"
      updatedAt="[Informar data]"
      intro="Os cursos e videoaulas são comercializados e entregues pela Hotmart. Este site apresenta as formações e direciona para o checkout oficial."
      sections={[
        {
          title: '1. Onde a compra acontece',
          paragraphs: [
            'Ao clicar em "Quero acessar", você é direcionado ao checkout da Hotmart, em uma nova aba. Nenhum pagamento é processado neste site.',
            'Os dados de pagamento são tratados exclusivamente pela Hotmart, conforme os termos e a política de privacidade daquela plataforma.',
          ],
        },
        {
          title: '2. Liberação do acesso',
          paragraphs: [
            'Após a confirmação do pagamento, o acesso é enviado pela Hotmart para o e-mail utilizado na compra. As aulas são assistidas na área de alunos da própria plataforma.',
            'Este site não possui área de membros própria e não realiza a liberação de acesso.',
          ],
        },
        {
          title: '3. Prazo de acesso e certificado',
          paragraphs: [
            'O período de acesso e a eventual emissão de certificado são os informados na página de cada formação e confirmados no checkout no momento da compra. Quando essas informações não estiverem indicadas, significa que a condição ainda não foi definida.',
          ],
        },
        {
          title: '4. Direito de arrependimento e reembolso',
          paragraphs: [
            'Compras realizadas pela internet observam o direito de arrependimento previsto na legislação de defesa do consumidor, exercido junto à plataforma responsável pela venda.',
            'Solicitações de reembolso devem ser feitas diretamente pelos canais da Hotmart. [Informar prazo e condições adicionais praticadas]',
          ],
        },
        {
          title: '5. Uso do conteúdo adquirido',
          list: [
            'O acesso é pessoal e intransferível.',
            'É proibido gravar, reproduzir, compartilhar ou comercializar as aulas e os materiais.',
            'O descumprimento pode acarretar o cancelamento do acesso, sem prejuízo das medidas cabíveis.',
          ],
        },
        {
          title: '6. Suporte',
          paragraphs: [
            'Dúvidas sobre pagamento, acesso e reembolso devem ser tratadas com o suporte da Hotmart. Dúvidas sobre o conteúdo podem ser encaminhadas pelos canais de contato do site.',
          ],
        },
      ]}
    />
  )
}
