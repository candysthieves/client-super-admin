import { Suspense } from 'react'
import { PostsGrid, PostsGridSkeleton } from '@/widgets/posts-grid'

export const PostsList = () => {
  return (
    <Suspense fallback={<PostsGridSkeleton />}>
      <PostsGrid />
    </Suspense>
  )
}
