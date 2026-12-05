import type { UserProfile } from '@/shared/types'

export async function UserProfile({ userId }: UserProfile) {
  return <div>{`User: ${userId}`}</div>
}
