import { z } from 'zod'
import { meResponseSchema } from './schemas/me-schemas'

export type MeResponse = z.infer<typeof meResponseSchema>
