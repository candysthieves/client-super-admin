import { z } from 'zod'

export const deletePostErrorFieldSchema = z.enum(['postId'])
