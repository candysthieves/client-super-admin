import { usePathname } from 'next/navigation'
import { permissionMobileMenuItems } from '@/widgets/permission-mobile-menu/model'
import {
  type PermissionSidebarItem,
  permissionSidebarItems,
} from '@/widgets/permission-sidebar/model'

export function useActiveMenuItem(userId?: string) {
  const pathname = usePathname()

  const getActiveId = (items: PermissionSidebarItem[]) => {
    if (pathname.startsWith('/users/')) {
      return items.find(item => item.href === '/users')?.id ?? ''
    }

    const exactMatch = items.find(item => {
      if (typeof item.href === 'function' && userId) {
        return item.href(userId) === pathname
      }

      return item.href === pathname
    })

    return exactMatch?.id ?? ''
  }

  return {
    sidebarId: getActiveId(permissionSidebarItems),
    mobileMenuId: getActiveId(permissionMobileMenuItems),
  }
}
