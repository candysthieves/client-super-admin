import { LogOut, Sidebar } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { usePermissions } from '@/features/permissions/use-permissions'
import { permissionSidebarItems } from '@/widgets/permission-sidebar/model'
import s from './PermissionSidebar.module.scss'

type PermissionSidebarProps = {
  userId?: string
  activeSidebarId: string
  onLogout: () => void
}

export const PermissionSidebar = ({
  userId = '',
  activeSidebarId,
  onLogout,
}: PermissionSidebarProps) => {
  const { can, isReady } = usePermissions()

  if (!isReady) return null

  // ToDO: change when permissions will be added
  // const visibleSidebarItems = permissionSidebarItems.filter(
  //   ({ permission }) => !permission || can(permission)
  // )
  const visibleSidebarItems = permissionSidebarItems

  return (
    <aside className={s.sidebar}>
      <Sidebar
        linkTag={Link}
        userId={userId}
        activeId={activeSidebarId}
        items={visibleSidebarItems}
        logOutIcon={<LogOut />}
        onLogout={onLogout}
      />
    </aside>
  )
}
