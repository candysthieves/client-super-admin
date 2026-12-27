import { z } from 'zod'

export const commentSchema = z.object({
  id: z.string().min(1, 'Comment ID is required'),
  username: z.string(),
  avatarUrl: z.url().optional(),
  text: z.string().min(1, 'Comment text is required').max(500, 'Comment is too long'),
  createdAt: z.string(), // or z.date().nullable()
  likesCount: z.number().int().nonnegative().optional(),
})
