'use client'

import { clsx, Menu } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ReactNode, useState } from 'react'
import { LogoutModal } from '@/features/auth/logout'
import { useAuth } from '@/features/auth/me/model/hooks'
import { useActiveMenuItem } from '@/widgets/permission-mobile-menu/hooks'
import { isMobileMenuHiddenByPath } from '@/widgets/permission-mobile-menu/model'
import { PermissionMobileMenu } from '@/widgets/permission-mobile-menu/ui'
import { PermissionSidebar } from '@/widgets/permission-sidebar/ui'
import s from './AuthShellContent.module.scss'

export const AuthShellContent = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname()
  const { user } = useAuth()
  const { sidebarId: activeSidebarId, mobileMenuId: activeMobileMenuId } = useActiveMenuItem(
    user?.id
  )
  const isMobileMenuHidden = isMobileMenuHiddenByPath(pathname)
  const [logoutOpen, setLogoutOpen] = useState(false)

  const userId = user?.id

  const openLogoutModal = () => setLogoutOpen(true)

  return (
    <div className={clsx(s.container, s.containerAuthenticated)}>
      <PermissionSidebar
        userId={userId}
        activeSidebarId={activeSidebarId}
        onLogout={openLogoutModal}
      />

      <LogoutModal open={logoutOpen} onClose={() => setLogoutOpen(false)} />

      <main className={s.content}>{children}</main>

      {!isMobileMenuHidden && (
        <PermissionMobileMenu userId={userId} activeMobileMenuId={activeMobileMenuId} />
      )}
    </div>
  )
}
