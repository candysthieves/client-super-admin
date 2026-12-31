import type { UserProfileParams } from '@/_pages/userProfile/UserProfile'
import type { UserDetailsPart } from '@/widgets/user-details/ui/user-details-tabs'
import { UserProfile as UserProfileContent } from '@/_pages/userProfile'

type ProfilePageProps = {
  params: Promise<UserProfileParams> | UserProfileParams
  searchParams: Promise<{ part?: UserDetailsPart }>
}

export default async function UserProfilePage({ params, searchParams }: ProfilePageProps) {
  const { userId } = await params
  const { part } = await searchParams

  return <UserProfileContent userId={userId} part={part} />
}
