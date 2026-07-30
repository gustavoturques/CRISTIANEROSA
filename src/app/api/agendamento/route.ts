import { NextResponse } from 'next/server'
import { forwardSubmission, sanitizePayload } from '@/lib/forms-server'

/**
 * Recebe as solicitações de horário do formulário interno (usado quando
 * não há Cal.com/Calendly configurado).
 *
 * Para a integração direta com o Google Calendar (Opção B), este é o
 * ponto onde a criação do evento deve ser feita — sempre no servidor,
 * lendo GOOGLE_SERVICE_ACCOUNT_* das variáveis de ambiente. As
 * credenciais nunca devem ser expostas no navegador.
 */
export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 })
  }

  const data = sanitizePayload(body)

  const required = ['name', 'phone', 'email', 'date', 'time']
  const missing = required.filter((field) => !data[field])
  if (missing.length > 0) {
    return NextResponse.json(
      { error: 'Campos obrigatórios ausentes.', fields: missing },
      { status: 422 },
    )
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: 'E-mail inválido.', fields: ['email'] }, { status: 422 })
  }

  const result = await forwardSubmission('agendamento', data)
  if (!result.ok) {
    return NextResponse.json({ error: 'Não foi possível registrar a solicitação.' }, { status: 502 })
  }

  return NextResponse.json({
    status: 'aguardando',
    message: 'Seu horário foi solicitado com sucesso.',
  })
}
