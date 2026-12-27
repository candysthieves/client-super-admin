import { z } from 'zod'
import { editPostRequestSchema } from './schemas/edit-post-schemas'

export type EditPostRequest = z.infer<typeof editPostRequestSchema>
