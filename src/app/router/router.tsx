import { createBrowserRouter } from 'react-router-dom'
import { RequireAuth } from '@/app/router/guards/RequireAuth'
import { NotFoundPage } from '@/app/router/pages/NotFoundPage'
import { RouteErrorPage } from '@/app/router/pages/RouteErrorPage'
import { AuthCallbackPage } from '@/auth/pages/AuthCallbackPage'
import { LoginPage } from '@/auth/pages/LoginPage'
import { LogoutCallbackPage } from '@/auth/pages/LogoutCallbackPage'
import { SilentCallbackPage } from '@/auth/pages/SilentCallbackPage'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { HomePage } from '@/features/home/pages/HomePage'
import { LearningPage } from '@/features/learning/pages/LearningPage'
import { AppShell } from '@/features/shell/layouts/AppShell'

export const router = createBrowserRouter([
  {
    path: '/auth/callback',
    element: <AuthCallbackPage />,
    errorElement: <RouteErrorPage />,
  },
  {
    path: '/auth/logout/callback',
    element: <LogoutCallbackPage />,
    errorElement: <RouteErrorPage />,
  },
  {
    path: '/auth/silent/callback',
    element: <SilentCallbackPage />,
    errorElement: <RouteErrorPage />,
  },
  {
    path: '/',
    element: <AppShell />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'learn',
        element: <LearningPage />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        element: <RequireAuth />,
        children: [
          {
            path: 'dashboard',
            element: <DashboardPage />,
          },
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
