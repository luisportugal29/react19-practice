import {
  InMemoryWebStorage,
  UserManager,
  WebStorageStateStore,
  type UserManagerSettings,
} from 'oidc-client-ts'
import { env } from '@/shared/config/env'

const browserStorage =
  typeof window === 'undefined' ? new InMemoryWebStorage() : window.sessionStorage

const sessionStore = new WebStorageStateStore({ store: browserStorage })

export const authSettings: UserManagerSettings = {
  authority: env.authAuthority,
  metadataUrl: env.authMetadataUrl,
  client_id: env.authClientId,
  redirect_uri: env.authRedirectUri,
  post_logout_redirect_uri: env.authPostLogoutRedirectUri,
  silent_redirect_uri: env.authEnableSilentRenew
    ? env.authSilentRedirectUri
    : undefined,
  response_type: 'code',
  scope: env.authScope,
  loadUserInfo: env.authLoadUserInfo,
  automaticSilentRenew: env.authEnableSilentRenew,
  revokeTokensOnSignout: env.authRevokeOnSignout,
  filterProtocolClaims: true,
  monitorSession: false,
  userStore: sessionStore,
  // Guardamos estado OIDC y tokens solo en sessionStorage.
  // Las preferencias de UI viven en Zustand/localStorage, nunca al reves.
  stateStore: sessionStore,
  extraQueryParams: env.authAudience
    ? {
        audience: env.authAudience,
      }
    : undefined,
}

export const userManager = new UserManager(authSettings)
