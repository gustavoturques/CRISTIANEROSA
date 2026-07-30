/**
 * ====================================================================
 * ENCAMINHAMENTO DE FORMULÁRIOS (somente servidor)
 * --------------------------------------------------------------------
 * As rotas de API deste projeto não gravam dados: elas encaminham a
 * solicitação para o destino configurado em FORMS_WEBHOOK_URL
 * (Make, n8n, Zapier, Google Apps Script...).
 *
 * Sem webhook configurado, a solicitação é apenas registrada no log da
 * função — útil em desenvolvimento e suficiente para não perder o envio
 * enquanto a integração final não é definida.
 *
 * Nenhum segredo definido aqui chega ao navegador: este módulo só é
 * importado por rotas de servidor.
 * ====================================================================
 */

export type FormKind = 'agendamento' | 'mentoria' | 'contato'

/** Remove campos vazios e limita o tamanho de cada valor. */
export function sanitizePayload(input: unknown): Record<string, string> {
  if (typeof input !== 'object' || input === null) return {}

  const output: Record<string, string> = {}
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    if (value === null || value === undefined) continue
    const text = String(value).trim().slice(0, 2000)
    if (text) output[key] = text
  }
  return output
}

export async function forwardSubmission(
  kind: FormKind,
  payload: Record<string, string>,
): Promise<{ ok: boolean; delivered: boolean }> {
  const webhook = process.env.FORMS_WEBHOOK_URL
  const body = {
    kind,
    receivedAt: new Date().toISOString(),
    notifyEmail: process.env.FORMS_NOTIFICATION_EMAIL ?? '',
    data: payload,
  }

  if (!webhook) {
    console.info(`[formulário:${kind}] recebido (sem FORMS_WEBHOOK_URL configurado)`, {
      fields: Object.keys(payload),
    })
    return { ok: true, delivered: false }
  }

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      /* Evita que a função fique pendurada se o destino não responder. */
      signal: AbortSignal.timeout(8000),
    })
    return { ok: response.ok, delivered: response.ok }
  } catch (error) {
    console.error(`[formulário:${kind}] falha ao encaminhar`, error)
    return { ok: false, delivered: false }
  }
}
