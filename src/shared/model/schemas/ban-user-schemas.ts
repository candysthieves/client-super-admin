import { z } from 'zod'

export const banUserErrorFieldSchema = z.enum(['userId', 'Admin'])
