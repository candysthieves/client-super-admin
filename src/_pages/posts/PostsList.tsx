import { Suspense } from 'react'
import { PostsGrid } from '@/widgets/posts-grid'

export const PostsList = () => {
  return (
    <Suspense>
      <PostsGrid />
    </Suspense>
  )
}
