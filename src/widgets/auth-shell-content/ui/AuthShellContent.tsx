'use client'

import { clsx, LogOut, Menu, Sidebar } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ReactNode, useState } from 'react'
import { LogoutModal } from '@/features/auth/logout'
import { useAuth } from '@/features/auth/me/model/hooks'
import { useActiveMenuItem } from '@/shared/lib/hooks'
import { isMobileMenuHiddenByPath, mobileMenuItems, sidebarItems } from '@/shared/navigation'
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

  return (
    <div className={clsx(s.container, s.containerAuthenticated)}>
      <aside className={s.sidebar}>
        <Sidebar
          linkTag={Link}
          userId={userId}
          activeId={activeSidebarId}
          items={sidebarItems}
          logOutIcon={<LogOut />}
          onLogout={() => setLogoutOpen(true)}
        />
      </aside>

      <LogoutModal open={logoutOpen} onClose={() => setLogoutOpen(false)} />

      <main className={s.content}>{children}</main>

      {!isMobileMenuHidden && (
        <div className={s.bottomNavigation}>
          <Menu
            userId={userId}
            linkTag={Link}
            activeId={activeMobileMenuId}
            items={mobileMenuItems}
          />
        </div>
      )}
    </div>
  )
}
