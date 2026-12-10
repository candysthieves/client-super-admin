import { z } from 'zod'

export const deleteUserErrorFieldSchema = z.enum(['userId', 'Admin'])
