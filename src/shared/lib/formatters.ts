export function formatDateTime(unixSeconds?: number | null) {
  if (!unixSeconds) {
    return 'No disponible'
  }

  return new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(unixSeconds * 1000))
}

export function formatJson(value: unknown) {
  return JSON.stringify(value, null, 2) ?? 'Sin datos'
}

export function formatErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Ocurrio un error inesperado.'
}
