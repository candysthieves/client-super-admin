import { z } from 'zod'

export const verifyUserErrorFieldSchema = z.enum(['userId', 'Admin'])
