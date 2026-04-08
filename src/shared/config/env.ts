import { z } from 'zod'

const optionalString = z.string().optional()
const optionalBooleanString = z
  .enum(['true', 'false'])
  .optional()
  .transform((value) => value === 'true')

const envSchema = z.object({
  VITE_APP_NAME: optionalString,
  VITE_API_BASE_URL: optionalString,
  VITE_DEV_PROXY_TARGET: optionalString,
  VITE_AUTH_AUTHORITY: optionalString,
  VITE_AUTH_CLIENT_ID: optionalString,
  VITE_AUTH_SCOPE: optionalString,
  VITE_AUTH_REDIRECT_URI: optionalString,
  VITE_AUTH_POST_LOGOUT_REDIRECT_URI: optionalString,
  VITE_AUTH_SILENT_REDIRECT_URI: optionalString,
  VITE_AUTH_ENABLE_SILENT_RENEW: optionalBooleanString,
  VITE_AUTH_LOAD_USER_INFO: optionalBooleanString,
  VITE_AUTH_REVOKE_ON_SIGNOUT: optionalBooleanString,
  VITE_AUTH_METADATA_URL: optionalString,
  VITE_AUTH_AUDIENCE: optionalString,
})

export type AppEnv = {
  appName: string
  apiBaseUrl: string
  devProxyTarget?: string
  authAuthority: string
  authClientId: string
  authScope: string
  authRedirectUri: string
  authPostLogoutRedirectUri: string
  authSilentRedirectUri: string
  authEnableSilentRenew: boolean
  authLoadUserInfo: boolean
  authRevokeOnSignout: boolean
  authMetadataUrl?: string
  authAudience?: string
}

function defaultOrigin() {
  return typeof window === 'undefined'
    ? 'http://localhost:5173'
    : window.location.origin
}

export function parseEnv(
  source: Record<string, string | boolean | undefined>,
  origin = defaultOrigin(),
): AppEnv {
  const parsed = envSchema.parse(source)

  return {
    appName: parsed.VITE_APP_NAME ?? 'React 2026 Foundation',
    apiBaseUrl: parsed.VITE_API_BASE_URL ?? '/api',
    devProxyTarget: parsed.VITE_DEV_PROXY_TARGET || undefined,
    authAuthority: parsed.VITE_AUTH_AUTHORITY ?? 'https://localhost:9000',
    authClientId: parsed.VITE_AUTH_CLIENT_ID ?? 'react-spa',
    authScope: parsed.VITE_AUTH_SCOPE ?? 'openid profile email api.read',
    authRedirectUri: parsed.VITE_AUTH_REDIRECT_URI ?? `${origin}/auth/callback`,
    authPostLogoutRedirectUri:
      parsed.VITE_AUTH_POST_LOGOUT_REDIRECT_URI ?? `${origin}/`,
    authSilentRedirectUri:
      parsed.VITE_AUTH_SILENT_REDIRECT_URI ?? `${origin}/auth/silent/callback`,
    authEnableSilentRenew: parsed.VITE_AUTH_ENABLE_SILENT_RENEW,
    authLoadUserInfo: parsed.VITE_AUTH_LOAD_USER_INFO,
    authRevokeOnSignout: parsed.VITE_AUTH_REVOKE_ON_SIGNOUT,
    authMetadataUrl: parsed.VITE_AUTH_METADATA_URL || undefined,
    authAudience: parsed.VITE_AUTH_AUDIENCE || undefined,
  }
}

export const env = parseEnv(import.meta.env)
