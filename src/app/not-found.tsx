import { LinkButton } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="bg-porcelain py-24 sm:py-32">
      <div className="container max-w-content text-center">
        <p className="eyebrow">Página não encontrada</p>
        <h1 className="mx-auto mt-6 max-w-2xl text-display-sm sm:text-display">
          Esta página não está mais por aqui.
        </h1>
        <p className="lead mx-auto mt-6 max-w-lg">
          O endereço pode ter mudado. Você pode voltar ao início ou seguir direto para o
          agendamento.
        </p>

        <div className="mt-10 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
          <LinkButton href="/" variant="primary" size="lg" withArrow>
            Voltar ao início
          </LinkButton>
          <LinkButton href="/agendamento" variant="secondary" size="lg">
            Agendar avaliação
          </LinkButton>
        </div>
      </div>
    </section>
  )
}
