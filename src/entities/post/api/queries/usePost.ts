import { useQuery } from '@tanstack/react-query'
import { postKeys } from '../../model/postKeys'
import { getPostById } from '../getPostById'

export const usePost = (postId?: string) =>
  useQuery({
    queryKey: postKeys.post(postId ?? ''),
    queryFn: () => getPostById(postId!),
    enabled: Boolean(postId),
  })
