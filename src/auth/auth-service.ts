import type { User } from 'oidc-client-ts'
import { userManager } from '@/auth/auth-config'

async function getCurrentUser() {
  const user = await userManager.getUser()

  if (user?.expired) {
    await userManager.removeUser()
    return null
  }

  return user
}

export const authService = {
  events: userManager.events,
  clearStaleState: () => userManager.clearStaleState(),
  getUser: () => getCurrentUser(),
  getAccessToken: async () => {
    const user = await getCurrentUser()
    return user?.access_token ?? null
  },
  signinRedirect: (returnTo = '/dashboard') =>
    userManager.signinRedirect({
      state: { returnTo },
    }),
  completeSignin: (url = window.location.href) =>
    userManager.signinRedirectCallback(url),
  signinSilent: () => userManager.signinSilent(),
  completeSilentSignin: (url = window.location.href) =>
    userManager.signinSilentCallback(url),
  signoutRedirect: (returnTo = '/') =>
    userManager.signoutRedirect({
      state: { returnTo },
    }),
  completeSignout: (url = window.location.href) =>
    userManager.signoutRedirectCallback(url),
  removeUser: () => userManager.removeUser(),
}

export type AuthenticatedUser = User
