import { request } from '@/shared/api'

export const editPost = (postId: string, description: string) =>
  request<void>(`/posts/${encodeURIComponent(postId)}`, {
    method: 'PUT',
    body: JSON.stringify({ description }),
  })
