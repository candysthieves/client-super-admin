import { requestValidated } from '@/shared/api'
import { postSchema } from './../model/schemas/post-schemas'

export const getPostById = (postId: string) =>
  requestValidated(`/posts/${encodeURIComponent(postId)}`, postSchema)
