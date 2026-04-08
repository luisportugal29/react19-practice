import type { User, UserProfile } from 'oidc-client-ts'
import { formatErrorMessage } from '@/shared/lib/formatters'

type RedirectState = {
  returnTo?: string
}

export function getUserDisplayName(profile?: UserProfile | null) {
  return (
    profile?.preferred_username ??
    profile?.name ??
    profile?.email ??
    profile?.sub ??
    'Invitado'
  )
}

export function resolveReturnTo(
  user: Pick<User, 'state'> | null,
  fallback = '/dashboard',
) {
  const state = user?.state

  if (
    state &&
    typeof state === 'object' &&
    'returnTo' in state &&
    typeof (state as RedirectState).returnTo === 'string'
  ) {
    return (state as RedirectState).returnTo ?? fallback
  }

  return fallback
}

export function getAuthErrorMessage(error: unknown) {
  return formatErrorMessage(error)
}
