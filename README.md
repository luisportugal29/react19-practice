# React 2026 Foundation

Base escalable en React 19 para aprendizaje y crecimiento real. Incluye routing anidado, auth OAuth2 Authorization Code + PKCE lista para Spring Security, Zustand para UI state, TanStack Query para server state y una interfaz minimalista.

## Stack

- React 19.2
- Vite 8
- React Router 7
- TanStack Query 5
- Zustand 5
- oidc-client-ts 3
- Zod 4
- Vitest

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
npm run test
```

## Variables de entorno

Parte de `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_AUTH_AUTHORITY=http://localhost:9000
VITE_AUTH_CLIENT_ID=react-spa
VITE_AUTH_SCOPE=openid profile email api.read
VITE_AUTH_REDIRECT_URI=http://localhost:5173/auth/callback
VITE_AUTH_POST_LOGOUT_REDIRECT_URI=http://localhost:5173/
VITE_AUTH_SILENT_REDIRECT_URI=http://localhost:5173/auth/silent/callback
VITE_AUTH_ENABLE_SILENT_RENEW=false
```

## Estructura

```text
src/
  app/        -> bootstrap, providers y router
  auth/       -> OIDC, contexto, hooks y callbacks OAuth
  features/   -> paginas y modulos por dominio
  shared/     -> cliente API, config, utilidades y UI reusable
  state/      -> stores globales de UI
  styles/     -> tokens y estilos globales
```

## Integracion con Spring Security

Configura el Authorization Server para registrar un cliente publico:

- `client_id = react-spa`
- `authorization_code` habilitado
- PKCE obligatorio
- `redirect_uri` hacia `http://localhost:5173/auth/callback`
- `post_logout_redirect_uri` hacia `http://localhost:5173/`

En el resource server, expone un endpoint protegido como `/api/me` para validar el access token desde el dashboard.

## Ruta sugerida de estudio

1. Abre `/learn` para repasar bases y cambios importantes desde React 2022.
2. Revisa `/login` para entender el flujo PKCE.
3. Entra a `/dashboard` para ver auth state + server state funcionando juntos.

## Notas

- Los tokens quedan en `sessionStorage` via `oidc-client-ts`.
- Zustand persiste solo preferencias de UI.
- Para escenarios de seguridad mas exigentes, considera un BFF en vez de una SPA publica.
