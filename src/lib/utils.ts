/** Concatena classes ignorando valores falsos. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}

/** Marca visualmente placeholders ainda não substituídos. */
export function isPlaceholder(value: string): boolean {
  return /\[[A-Z_]+\]|\[Preencher\]|\[Definir|\[Confirmar|\[Informar|\[Listar/.test(value)
}

export function formatAddress(address: {
  street: string
  district: string
  city: string
  state: string
  postalCode: string
}): string {
  return `${address.street}, ${address.district} — ${address.city}/${address.state}, ${address.postalCode}`
}
