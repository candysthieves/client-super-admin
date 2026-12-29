import {
  Block,
  BlockOutline,
  MoreHorizontalOutline,
  Paid,
  PersonRemoveOutline,
} from '@candy.thieves/ui-kit-lumos'
import { PERMISSIONS } from '@/shared/constants'
import { type Permission } from '@/shared/types'
import type { ActionHandlers, TableUser } from '../types'

export const getUserListActionItems = (
  user: TableUser,
  handlers: ActionHandlers,
  can: (permission: Permission) => boolean
) => [
  ...(can(PERMISSIONS.UsersDelete)
    ? [
        {
          id: 'delete-user',
          icon: <PersonRemoveOutline size={18} />,
          label: 'Delete User',
          onSelect: () => handlers.onDeleteUser(user),
        },
      ]
    : []),

  ...(can(user.isBanned ? PERMISSIONS.UsersUnblock : PERMISSIONS.UsersBlock)
    ? [
        {
          id: 'toggle-ban',
          icon: user.isBanned ? <BlockOutline size={18} /> : <Block size={18} />,
          label: user.isBanned ? 'Unban in the system' : 'Ban in the system',
          onSelect: () => handlers.onToggleBan(user),
        },
      ]
    : []),

  ...(can(PERMISSIONS.VerificationApprove)
    ? [
        {
          id: 'toggle-verify',
          icon: (
            <Paid
              size={18}
              color={user.isVerified ? 'var(--color-dark-100)' : 'var(--color-accent-100)'}
            />
          ),
          label: user.isVerified ? 'Unverify user' : 'Verify user',
          onSelect: () => handlers.onToggleVerify(user),
        },
      ]
    : []),

  ...(can(PERMISSIONS.UsersRead)
    ? [
        {
          id: 'more-information',
          icon: <MoreHorizontalOutline size={18} />,
          label: 'More Information',
          onSelect: () => handlers.onMoreInformation(user.id),
        },
      ]
    : []),
]
