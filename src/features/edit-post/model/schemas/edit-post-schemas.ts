import { z } from 'zod'

export const editPostRequestSchema = z.object({
  description: z.string().max(500),
})
