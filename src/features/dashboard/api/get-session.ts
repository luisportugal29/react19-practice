import { z } from 'zod'
import { apiFetch } from '@/shared/api/api-client'

export const sessionSummarySchema = z
  .object({
    sub: z.string().optional(),
    preferred_username: z.string().optional(),
    name: z.string().optional(),
    email: z.string().optional(),
    scope: z.string().optional(),
    authorities: z.array(z.string()).optional(),
  })
  .passthrough()

export type SessionSummary = z.infer<typeof sessionSummarySchema>

export function getSessionSummary() {
  return apiFetch('/me', {
    auth: true,
    schema: sessionSummarySchema,
  })
}
