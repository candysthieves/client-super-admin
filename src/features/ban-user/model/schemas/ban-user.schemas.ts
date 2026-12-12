import { z } from 'zod'

export const banReasonSchema = z.object({
  id: z.number().positive(),
  code: z.string(),
  name: z.string(),
})

export const banReasonSelectOptionSchema = z.object({
  id: z.number().positive(),
  value: z.string(),
  label: z.string(),
})

export const banReasonsResponseSchema = z.array(banReasonSchema)

export const banUserRequestSchema = z.object({
  reasonId: z.number().positive(),
})
