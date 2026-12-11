import {
  CreditCardOutline,
  ImageOutline,
  Person,
  SidebarItem,
  TrendingUp,
} from '@candy.thieves/ui-kit-lumos'
import { Permissions, type Permission } from '@/features/permissions'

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
    permission: Permissions.UsersRead,
  },
  {
    activeIcon: <TrendingUp />,
    href: '/statistics',
    icon: <TrendingUp />,
    id: 'statistics',
    label: 'Statistics',
    // permission: Permissions.StatisticsRead,
    permission: Permissions.AllSuperAdmin, // ToDo change later to Permissions.StatisticsRead
  },

  {
    activeIcon: <CreditCardOutline />,
    href: '/payments',
    icon: <CreditCardOutline />,
    id: 'payments list',
    label: 'Payments list',
    permission: Permissions.PaymentsRead,
  },
  {
    activeIcon: <ImageOutline />,
    href: '/posts',
    icon: <ImageOutline />,
    id: 'posts list',
    label: 'Posts list',
    permission: Permissions.PostsRead,
  },
]

// {
//   title: 'Premium Management',
//     href: '/premium',
//   permission: PERMISSIONS.PREMIUM_GRANT,
// },
// {
//   title: 'Verification',
//     href: '/verification',
//   permission: PERMISSIONS.VERIFICATION_APPROVE,
// },
// {
//   title: 'Staff & Roles',
//     href: '/staff',
//   permission: PERMISSIONS.ROLES_MANAGE,
// },
// {
//   title: 'Audit Log',
//     href: '/audit',
//   permission: PERMISSIONS.AUDIT_READ,
// },
