import { z } from 'zod'
import { commentSchema } from '../model/schemas/comment-schema'

export type Comment = z.infer<typeof commentSchema>
