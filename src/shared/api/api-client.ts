import { type ZodType } from 'zod'
import { authService } from '@/auth/auth-service'
import { env } from '@/shared/config/env'

export class ApiError extends Error {
  public readonly status: number
  public readonly data?: unknown

  constructor(
    message: string,
    status: number,
    data?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

type ApiRequestOptions<T> = Omit<RequestInit, 'body'> & {
  body?: RequestInit['body'] | Record<string, unknown>
  auth?: boolean
  schema?: ZodType<T>
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Object.prototype.toString.call(value) === '[object Object]'
}

function buildUrl(path: string) {
  if (/^https?:\/\//.test(path)) {
    return path
  }

  const base = env.apiBaseUrl.replace(/\/$/, '')
  const nextPath = path.replace(/^\//, '')
  return `${base}/${nextPath}`
}

function getErrorMessage(status: number, payload: unknown) {
  if (payload && typeof payload === 'object') {
    if ('message' in payload && typeof payload.message === 'string') {
      return payload.message
    }

    if (
      'error_description' in payload &&
      typeof payload.error_description === 'string'
    ) {
      return payload.error_description
    }
  }

  return `La solicitud fallo con status ${status}.`
}

export async function apiFetch<T = unknown>(
  path: string,
  options: ApiRequestOptions<T> = {},
) {
  const { auth = false, schema, body: rawBody, headers, ...requestInit } = options
  const nextHeaders = new Headers(headers)

  if (!nextHeaders.has('Accept')) {
    nextHeaders.set('Accept', 'application/json')
  }

  if (auth) {
    const accessToken = await authService.getAccessToken()

    if (!accessToken) {
      throw new ApiError('No existe una sesion valida para llamar al API.', 401)
    }

    nextHeaders.set('Authorization', `Bearer ${accessToken}`)
  }

  let body: BodyInit | undefined

  if (
    rawBody instanceof FormData ||
    typeof rawBody === 'string' ||
    rawBody instanceof URLSearchParams
  ) {
    body = rawBody
  } else if (rawBody && isPlainObject(rawBody)) {
    nextHeaders.set('Content-Type', 'application/json')
    body = JSON.stringify(rawBody)
  } else {
    body = rawBody as BodyInit | undefined
  }

  const response = await fetch(buildUrl(path), {
    ...requestInit,
    headers: nextHeaders,
    body,
  })

  const contentType = response.headers.get('content-type') ?? ''
  const hasJsonBody = contentType.includes('application/json')
  const payload =
    response.status === 204
      ? undefined
      : hasJsonBody
        ? await response.json()
        : await response.text()

  if (!response.ok) {
    throw new ApiError(
      getErrorMessage(response.status, payload),
      response.status,
      payload,
    )
  }

  if (!schema) {
    return payload as T
  }

  return schema.parse(payload)
}
