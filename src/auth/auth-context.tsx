import {
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react'
import type { User } from 'oidc-client-ts'
import {
  AuthContext,
  type AuthContextValue,
} from '@/auth/auth-context'
import { authService } from '@/auth/auth-service'
import { getAuthErrorMessage } from '@/auth/utils/auth-helpers'

type AuthSnapshot = Omit<
  AuthContextValue,
  'login' | 'logout' | 'refreshSession'
>

const initialSnapshot: AuthSnapshot = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [snapshot, setSnapshot] = useState<AuthSnapshot>(initialSnapshot)

  function applyUser(user: User | null, error: string | null = null) {
    setSnapshot({
      user,
      accessToken: user?.access_token ?? null,
      isAuthenticated: Boolean(user && !user.expired),
      isLoading: false,
      error,
    })
  }

  async function refreshSession() {
    setSnapshot((current) => ({
      ...current,
      isLoading: true,
      error: null,
    }))

    try {
      const user = await authService.getUser()
      applyUser(user)
    } catch (error) {
      applyUser(null, getAuthErrorMessage(error))
    }
  }

  async function login(returnTo?: string) {
    setSnapshot((current) => ({
      ...current,
      isLoading: true,
      error: null,
    }))

    try {
      console.log("redireccionando a " + returnTo)
      await authService.signinRedirect(returnTo)
    } catch (error) {
      setSnapshot((current) => ({
        ...current,
        isLoading: false,
        error: getAuthErrorMessage(error),
      }))
    }
  }

  async function logout() {
    setSnapshot((current) => ({
      ...current,
      isLoading: true,
      error: null,
    }))

    try {
      await authService.signoutRedirect()
    } catch (error) {
      setSnapshot((current) => ({
        ...current,
        isLoading: false,
        error: getAuthErrorMessage(error),
      }))
    }
  }

  useEffect(() => {
    let active = true

    const syncSession = async () => {
      try {
        await authService.clearStaleState()
        const user = await authService.getUser()

        if (active) {
          applyUser(user)
        }
      } catch (error) {
        if (active) {
          applyUser(null, getAuthErrorMessage(error))
        }
      }
    }

    void syncSession()

    const removeUserLoaded = authService.events.addUserLoaded((user) => {
      if (active) {
        applyUser(user)
      }
    })

    const removeUserUnloaded = authService.events.addUserUnloaded(() => {
      if (active) {
        applyUser(null)
      }
    })

    const removeAccessTokenExpired = authService.events.addAccessTokenExpired(
      () => {
        if (active) {
          applyUser(null, 'La sesion expiro. Inicia sesion de nuevo.')
        }
      },
    )

    return () => {
      active = false
      removeUserLoaded()
      removeUserUnloaded()
      removeAccessTokenExpired()
    }
  }, [])

  const value: AuthContextValue = {
    ...snapshot,
    login,
    logout,
    refreshSession,
  }

  // React 19 permite renderizar el contexto directamente como provider.
  return <AuthContext value={value}>{children}</AuthContext>
}
