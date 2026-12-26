import { request } from '@/shared/api'

export const deletePost = (postId: string) =>
  request<void>(`/posts/${encodeURIComponent(postId)}/hard-delete`, {
    method: 'DELETE',
  })
