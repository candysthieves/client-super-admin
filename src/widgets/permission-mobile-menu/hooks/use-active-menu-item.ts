import { usePathname, useSearchParams } from 'next/navigation'
import { permissionMobileMenuItems } from '@/widgets/permission-mobile-menu/model'
import {
  PermissionSidebarItem,
  permissionSidebarItems,
} from '@/widgets/permission-sidebar/model/permissionSidebarItems'

export function useActiveMenuItem(userId?: string) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Select link to highlight in Sidebar and Menu
  const getActiveId = (items: PermissionSidebarItem[]) => {
    const action = searchParams.get('action')

    const exactMatch = items.find(item => {
      if (typeof item.href === 'function' && userId) {
        return item.href(userId) === pathname
      }
      return item.href === pathname
    })
    if (exactMatch) return exactMatch.id

    // Profile with params and query params in URI
    if (pathname.startsWith('/profile/')) {
      // Current user`s profile
      if (userId && pathname === `/profile/${userId}`) {
        return 'profile'
      }
      return 'profile'
    }

    return ''
  }

  return {
    sidebarId: getActiveId(permissionSidebarItems),
    mobileMenuId: getActiveId(permissionMobileMenuItems),
  }
}
