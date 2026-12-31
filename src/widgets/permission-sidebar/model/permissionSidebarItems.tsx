import {
  CreditCardOutline,
  ImageOutline,
  Layers,
  Person,
  type SidebarItem,
  TrendingUp,
} from '@candy.thieves/ui-kit-lumos'
import type { Permission } from '@/shared/types'
import { PERMISSIONS } from '@/shared/constants'

export type PermissionSidebarItem = SidebarItem & {
  permission?: Permission
}

export const permissionSidebarItems: PermissionSidebarItem[] = [
  {
    activeIcon: <Person />,
    href: '/users',
    icon: <Person />,
    id: 'users list',
    label: 'Users list',
    permission: PERMISSIONS.UsersRead,
  },
  {
    activeIcon: <TrendingUp />,
    href: '/statistics',
    icon: <TrendingUp />,
    id: 'statistics',
    label: 'Statistics',
    permission: PERMISSIONS.StatisticsRead,
  },
  {
    activeIcon: <CreditCardOutline />,
    href: '/payments',
    icon: <CreditCardOutline />,
    id: 'payments list',
    label: 'Payments list',
    permission: PERMISSIONS.PaymentsRead,
  },
  {
    activeIcon: <ImageOutline />,
    href: '/posts',
    icon: <ImageOutline />,
    id: 'posts list',
    label: 'Posts list',
    permission: PERMISSIONS.PostsRead,
  },
  {
    activeIcon: <Layers />,
    href: '/permissions',
    icon: <Layers />,
    id: 'permissions',
    label: 'Permissions',
    permission: PERMISSIONS.RolesRead,
  },
]
