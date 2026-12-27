import { UserDetailsSkeleton } from '@/widgets/user-details/ui/user-details-skeleton'
import { UserPostsSkeletons } from '@/widgets/user-details/ui/user-posts/ui/UserPostsSkeleton'

export function UserProfileSkeleton() {
  return (
    <>
      <UserDetailsSkeleton />
      <UserPostsSkeletons />
    </>
  )
}
