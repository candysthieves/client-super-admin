import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
import { PermissionGuard } from '@/features/permissions'
import { ForbiddenAccessAlert } from '@/shared/ui'
import { CONTENT, STANDARD_TAB_ALERT_MESSAGE } from '../../../model'
import {
  DEFAULT_USER_DETAILS_PART,
  type UserDetailsPart,
  UserDetailsTabs,
} from '../../../ui/user-details-tabs'

export type UserDetailsTablesProps = {
  user: GetUserQuery['user']
  part?: UserDetailsPart
}

export const UserDetailsData = ({
  user,
  part = DEFAULT_USER_DETAILS_PART,
}: UserDetailsTablesProps) => {
  if (!user) {
    return null
  }

  const { component: Content, permission } = CONTENT[part]

  return (
    <>
      <UserDetailsTabs userId={user.id} part={part} />

      {permission ? (
        <PermissionGuard
          permission={permission}
          fallback={<ForbiddenAccessAlert message={STANDARD_TAB_ALERT_MESSAGE} />}
        >
          <Content user={user} />
        </PermissionGuard>
      ) : (
        <Content user={user} />
      )}
    </>
  )
}
