import { PERMISSIONS } from '@/shared/constants'
import {
  FollowersTab,
  FollowingTab,
  PaymentsTab,
  PostsTab,
} from '@/widgets/user-details/ui/user-details-content'
import type { UserTabContentConfig } from './types'
import { UserDetailsPart } from './tabs'

export const CONTENT: Record<UserDetailsPart, UserTabContentConfig> = {
  posts: {
    component: PostsTab,
    permission: PERMISSIONS.PostsRead,
  },
  payments: {
    component: PaymentsTab,
    permission: PERMISSIONS.PaymentsRead,
  },
  followers: {
    component: FollowersTab,
  },
  following: {
    component: FollowingTab,
  },
}

export const STANDARD_TAB_ALERT_MESSAGE = "You don't have permission to access this tab"
