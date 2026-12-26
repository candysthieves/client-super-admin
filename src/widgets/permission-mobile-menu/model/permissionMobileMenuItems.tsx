import type { ReactNode } from 'react'
import {
  CreditCardOutline,
  ImageOutline,
  Layers,
  Person,
  TrendingUp,
} from '@candy.thieves/ui-kit-lumos'
import type { Permission } from '@/shared/types'
import { PERMISSIONS } from '@/shared/constants'

type MenuItem = {
  id: string
  label: string
  href?: ((userId: string) => string) | string
  icon: ReactNode
  activeIcon: ReactNode
}

export type PermissionMenuItem = MenuItem & {
  permission?: Permission
}

export const permissionMobileMenuItems: PermissionMenuItem[] = [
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
    // permission: Permissions.StatisticsRead,
    permission: PERMISSIONS.AllSuperAdmin, // ToDo change later to Permissions.StatisticsRead
  },

  {
    activeIcon: <CreditCardOutline />,
    href: '/payments',
    icon: <CreditCardOutline />,
    id: 'payments list',
    label: 'PaymentsList list',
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
    permission: PERMISSIONS.RolesManage,
  },
]
