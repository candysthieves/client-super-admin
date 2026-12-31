import { Menu } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { usePermissions } from '@/features/permissions'
import { permissionMobileMenuItems } from '@/widgets/permission-mobile-menu/model'
import s from './PermissionMobileMenu.module.scss'

type PermissionMenuProps = {
  userId?: string
  activeMobileMenuId: string
}

export const PermissionMobileMenu = ({ userId = '', activeMobileMenuId }: PermissionMenuProps) => {
  const { can, isReady } = usePermissions()

  if (!isReady) return null

  const visibleMobileMenuItems = permissionMobileMenuItems.filter(
    ({ permission }) => !permission || can(permission)
  )

  return (
    <div className={s.navigation}>
      <Menu
        userId={userId}
        linkTag={Link}
        activeId={activeMobileMenuId}
        items={visibleMobileMenuItems}
      />
    </div>
  )
}
