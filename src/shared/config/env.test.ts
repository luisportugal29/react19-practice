import { describe, expect, it } from 'vitest'
import { parseEnv } from '@/shared/config/env'

describe('parseEnv', () => {
  it('usa defaults razonables cuando faltan variables', () => {
    const env = parseEnv({}, 'http://localhost:5173')

    expect(env.appName).toBe('React 2026 Foundation')
    expect(env.apiBaseUrl).toBe('/api')
    expect(env.authRedirectUri).toBe('http://localhost:5173/auth/callback')
    expect(env.authEnableSilentRenew).toBe(false)
  })

  it('convierte flags booleanos desde strings', () => {
    const env = parseEnv(
      {
        VITE_AUTH_ENABLE_SILENT_RENEW: 'true',
        VITE_AUTH_LOAD_USER_INFO: 'true',
        VITE_AUTH_REVOKE_ON_SIGNOUT: 'false',
      },
      'http://localhost:5173',
    )

    expect(env.authEnableSilentRenew).toBe(true)
    expect(env.authLoadUserInfo).toBe(true)
    expect(env.authRevokeOnSignout).toBe(false)
  })
})
