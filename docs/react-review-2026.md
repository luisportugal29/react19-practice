# Review React 2022 -> 2026

## 1. El render sigue siendo la base

- Un componente debe describir UI a partir de props y state.
- Si solo calculas valores derivados, no necesitas `useEffect`.
- `useEffect` se reserva para sincronizar algo externo: timers, sockets, listeners, auth callbacks, APIs imperativas.

## 2. El router ya es parte de la arquitectura

- No pienses en rutas solo como paginas.
- Usa layouts, guards y boundaries para que la estructura de navegacion sea parte del diseño de la app.
- En este proyecto, los callbacks de OAuth viven fuera del shell principal para no mezclar estados de navegacion.

## 3. Separa tipos de estado

- UI state: toggles, filtros, sidebar, tabs.
- Server state: datos remotos, cache, refetch, loading/error.
- Auth state: identidad del usuario, sesion, expiracion de token.

Intentar resolver los tres con el mismo patrón suele volver la app más frágil.

## 4. React 19 simplifica varias cosas

- El contexto puede renderizarse directamente como provider: `<AuthContext value={...}>`.
- `useDeferredValue` y `startTransition` ayudan a separar cambios urgentes de cambios pesados.
- La tendencia actual es usar menos memoizacion defensiva y escribir componentes mas claros.

## 5. OAuth en SPA

- Una SPA no puede proteger un `client_secret`.
- La opcion estandar es Authorization Code + PKCE.
- PKCE protege el intercambio del `authorization_code`, pero sigue siendo un cliente publico.
- En sistemas sensibles, un BFF suele ser una opcion mas robusta.

## 6. Que estudiar en este repo

- `src/app/router/router.tsx`
- `src/auth/auth-context.tsx`
- `src/auth/auth-config.ts`
- `src/features/learning/pages/LearningPage.tsx`
- `src/features/dashboard/pages/DashboardPage.tsx`
