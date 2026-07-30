import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Política de Cookies',
  description: 'Como este site utiliza cookies e como gerenciar suas preferências.',
  path: '/politicas/cookies',
})

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Políticas e termos"
      title="Política de Cookies"
      path="/politicas/cookies"
      updatedAt="[Informar data]"
      intro="Explicamos aqui quais cookies utilizamos e como você controla essa escolha."
      sections={[
        {
          title: '1. O que são cookies',
          paragraphs: [
            'Cookies são pequenos arquivos armazenados no seu navegador. Eles permitem que o site funcione corretamente e, quando autorizado, que a navegação seja medida de forma agregada.',
          ],
        },
        {
          title: '2. Cookies que utilizamos',
          list: [
            'Essenciais: necessários ao funcionamento do site e ao registro da sua própria escolha de cookies. Não dependem de consentimento.',
            'De medição: ajudam a entender de forma agregada quais páginas são mais acessadas. Só são carregados após o seu aceite.',
            'De terceiros: podem ser definidos por plataformas incorporadas, como a ferramenta de agendamento e o mapa, conforme as políticas desses serviços.',
          ],
        },
        {
          title: '3. Consentimento',
          paragraphs: [
            'Enquanto você não fizer uma escolha, nenhum script de medição é carregado. Ao selecionar "Apenas essenciais", os cookies de medição permanecem desativados.',
            'Sua escolha fica registrada no próprio navegador e pode ser alterada a qualquer momento.',
          ],
        },
        {
          title: '4. Como alterar sua escolha',
          paragraphs: [
            'Use o link "Preferências de cookies" no rodapé do site para reabrir o painel e revisar sua decisão. Você também pode limpar os dados do site diretamente nas configurações do seu navegador.',
          ],
        },
      ]}
    />
  )
}
