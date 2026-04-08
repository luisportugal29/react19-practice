export type LearningTrack =
  | 'all'
  | 'react-core'
  | 'routing'
  | 'state'
  | 'security'

export const learningTracks: Array<{ id: LearningTrack; label: string }> = [
  { id: 'all', label: 'Todo' },
  { id: 'react-core', label: 'Core' },
  { id: 'routing', label: 'Routing' },
  { id: 'state', label: 'State' },
  { id: 'security', label: 'Security' },
]

export const reviewSections = [
  {
    id: 'render-purity',
    track: 'react-core',
    title: 'Render puro primero',
    summary:
      'El componente debe describir UI a partir de props y state. Si necesitas sincronizar algo externo, usa Effect; si solo calculas datos, hazlo durante el render.',
    takeaway:
      'Si un useEffect solo recalcula informacion derivada, normalmente sobra.',
    learnInFiles: [
      'src/auth/auth-context.tsx',
      'src/features/learning/pages/LearningPage.tsx',
    ],
  },
  {
    id: 'modern-router',
    track: 'routing',
    title: 'El router ya no es solo URLs',
    summary:
      'En apps grandes, el router coordina layouts, guards, errores y callbacks OAuth.',
    takeaway:
      'Piensa en el router como estructura de la app, no solo como una lista de paths.',
    learnInFiles: [
      'src/app/router/router.tsx',
      'src/app/router/guards/RequireAuth.tsx',
    ],
  },
  {
    id: 'server-vs-ui-state',
    track: 'state',
    title: 'Server state y UI state son cosas distintas',
    summary:
      'TanStack Query cachea y refetch-a datos remotos. Zustand queda para preferencias locales y flujo visual.',
    takeaway:
      'No metas respuesta de APIs en stores globales si una libreria especializada ya resuelve cache e invalidacion.',
    learnInFiles: [
      'src/app/providers/query-client.ts',
      'src/state/ui-store.ts',
    ],
  },
  {
    id: 'oauth-spa',
    track: 'security',
    title: 'SPA publica, secretos cero',
    summary:
      'Una SPA no puede esconder client secrets. Lo correcto es Authorization Code + PKCE, y de ser posible un BFF en escenarios mas sensibles.',
    takeaway:
      'PKCE protege el intercambio del code, pero no vuelve privada a la SPA.',
    learnInFiles: ['src/auth/auth-config.ts', 'src/auth/auth-service.ts'],
  },
  {
    id: 'react-19-context',
    track: 'react-core',
    title: 'React 19 simplifica varios patrones',
    summary:
      'Puedes renderizar el contexto directamente como provider y usar utilidades como useEffectEvent o useDeferredValue cuando el caso lo amerita.',
    takeaway:
      'Menos boilerplate y menos memoizacion defensiva por reflejo.',
    learnInFiles: [
      'src/auth/auth-context.tsx',
      'src/features/learning/pages/LearningPage.tsx',
    ],
  },
  {
    id: 'config-validation',
    track: 'security',
    title: 'La configuracion tambien es codigo',
    summary:
      'Variables de entorno mal formadas rompen auth, routing y API. Validarlas temprano con Zod evita debugging innecesario.',
    takeaway:
      'Falla rapido y con mensajes claros.',
    learnInFiles: ['src/shared/config/env.ts', '.env.example'],
  },
] as const
