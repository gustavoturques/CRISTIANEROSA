import { NextResponse } from 'next/server'
import { forwardSubmission, sanitizePayload } from '@/lib/forms-server'

/** Recebe as candidaturas da mentoria presencial. */
export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 })
  }

  const data = sanitizePayload(body)

  const required = ['name', 'whatsapp', 'email', 'city']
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

  const result = await forwardSubmission('mentoria', data)
  if (!result.ok) {
    return NextResponse.json({ error: 'Não foi possível registrar a candidatura.' }, { status: 502 })
  }

  return NextResponse.json({ status: 'em_analise', message: 'Candidatura enviada com sucesso.' })
}
