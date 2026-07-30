import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Termos de Uso',
  description: 'Condições de utilização do site de Cristiane Rosa.',
  path: '/politicas/termos',
})

export default function TermosPage() {
  return (
    <LegalPage
      eyebrow="Políticas e termos"
      title="Termos de Uso"
      path="/politicas/termos"
      updatedAt="[Informar data]"
      intro="Ao utilizar este site, você concorda com as condições descritas abaixo."
      sections={[
        {
          title: '1. Objeto do site',
          paragraphs: [
            'Este site tem finalidade informativa e comercial: apresenta os serviços de estética, permite solicitar agendamentos, apresenta a mentoria presencial e divulga cursos e videoaulas.',
            'As aulas dos cursos não são hospedadas aqui. A compra, o pagamento e o acesso ao conteúdo são realizados pela Hotmart, sujeitos aos termos daquela plataforma.',
          ],
        },
        {
          title: '2. Caráter informativo do conteúdo',
          paragraphs: [
            'As informações sobre procedimentos e protocolos têm caráter informativo e não substituem avaliação profissional individual. Nenhum conteúdo do site deve ser interpretado como diagnóstico, prescrição ou garantia de resultado.',
            'A indicação de qualquer protocolo depende de avaliação prévia e das características individuais de cada pessoa.',
          ],
        },
        {
          title: '3. Agendamentos',
          paragraphs: [
            'A solicitação de horário realizada pelo site não constitui, por si só, confirmação definitiva. Determinados atendimentos passam por validação prévia de disponibilidade e adequação.',
            'As regras de cancelamento e reagendamento estão descritas em política específica.',
          ],
        },
        {
          title: '4. Uso adequado',
          list: [
            'Não é permitido utilizar o site para fins ilícitos ou que violem direitos de terceiros.',
            'Não é permitido reproduzir, distribuir ou comercializar os conteúdos sem autorização expressa.',
            'Não é permitido tentar acessar áreas restritas ou comprometer o funcionamento do site.',
          ],
        },
        {
          title: '5. Propriedade intelectual',
          paragraphs: [
            'Textos, imagens, marca, identidade visual e materiais didáticos são protegidos por direitos autorais e não podem ser utilizados sem autorização prévia e por escrito.',
          ],
        },
        {
          title: '6. Links externos',
          paragraphs: [
            'O site direciona para plataformas de terceiros, como Hotmart, WhatsApp, Instagram e a ferramenta de agendamento. O conteúdo e as políticas dessas plataformas são de responsabilidade de seus respectivos operadores.',
          ],
        },
        {
          title: '7. Limitação de responsabilidade',
          paragraphs: [
            'Empregamos esforços para manter as informações corretas e o site disponível, mas não é possível garantir funcionamento ininterrupto ou ausência total de falhas técnicas.',
          ],
        },
        {
          title: '8. Alterações',
          paragraphs: [
            'Estes termos podem ser atualizados a qualquer momento. A versão vigente é sempre a publicada nesta página. [Informar demais condições aplicáveis]',
          ],
        },
      ]}
    />
  )
}
