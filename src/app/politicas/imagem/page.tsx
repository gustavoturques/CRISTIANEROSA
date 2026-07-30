import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Uso de Imagem e Depoimentos',
  description:
    'Como as imagens de antes e depois e os depoimentos são autorizados, publicados e revogados.',
  path: '/politicas/imagem',
})

export default function ImagemPage() {
  return (
    <LegalPage
      eyebrow="Políticas e termos"
      title="Uso de Imagem e Depoimentos"
      path="/politicas/imagem"
      updatedAt="[Informar data]"
      intro="Nenhuma imagem ou depoimento é publicado sem autorização expressa da pessoa retratada."
      sections={[
        {
          title: '1. Autorização expressa',
          paragraphs: [
            'A publicação de fotografias, vídeos ou depoimentos depende de autorização específica, registrada por escrito, na qual constam a finalidade da divulgação, os canais em que a imagem poderá ser utilizada e o prazo da autorização.',
            'A participação é sempre voluntária e não interfere no atendimento de quem prefere não autorizar.',
          ],
        },
        {
          title: '2. Como os registros são feitos',
          list: [
            'Enquadramento, distância e iluminação mantidos comparáveis entre os registros.',
            'Sem filtros, retoques ou edições que alterem o resultado apresentado.',
            'Sem recortes que induzam a uma percepção diferente da realidade.',
            'Identificação apenas quando expressamente autorizada.',
          ],
        },
        {
          title: '3. Contexto obrigatório na divulgação',
          paragraphs: [
            'Toda publicação de resultado é acompanhada de aviso de que os resultados variam entre pessoas, conforme características individuais, histórico, constância no acompanhamento e cuidados domiciliares.',
            'Não são veiculadas promessas de resultado, garantias ou comparações que sugiram efeito uniforme.',
          ],
        },
        {
          title: '4. Revogação da autorização',
          paragraphs: [
            'A autorização pode ser revogada a qualquer momento, sem necessidade de justificativa. Após a solicitação, o material é retirado dos canais sob nossa gestão no menor prazo possível.',
            'Conteúdos já compartilhados por terceiros podem não ser passíveis de remoção imediata, o que é comunicado de forma transparente.',
          ],
        },
        {
          title: '5. Depoimentos',
          paragraphs: [
            'Os depoimentos são publicados de forma fiel ao texto enviado, admitindo-se apenas ajustes de pontuação ou redução de extensão que não alterem o sentido do relato.',
            'Depoimentos não são incentivados por contrapartida que comprometa a espontaneidade do relato. [Informar se há alguma condição adotada]',
          ],
        },
        {
          title: '6. Como solicitar remoção',
          paragraphs: [
            'Solicitações relacionadas a imagem ou depoimento podem ser enviadas pelos canais de contato informados ao final desta página.',
          ],
        },
      ]}
    />
  )
}
