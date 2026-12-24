'use client'

import { HeaderSuperAdmin } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { LogoutModal } from '@/features/auth/logout'
import { useAuth } from '@/features/auth/me'
import { UserStatus } from '@/features/auth/me/model/schemas/me-schemas'
import { mobileHeaderItems } from '@/shared/navigation'
import { STATUS } from '../model'

export const AppHeader = () => {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [logoutOpen, setLogoutOpen] = useState(false)

  const status = user?.status === UserStatus.ADMIN ? STATUS.admin : STATUS.moderator

  const signInHandler = () => {
    router.push('/sign-in')
  }

  const authenticatedMenuItems = mobileHeaderItems.map(item =>
    item.id === 'logOut' ? { ...item, onSelect: () => setLogoutOpen(true) } : item
  )

  return (
    <>
      <HeaderSuperAdmin
        isAuthenticated={isAuthenticated}
        brandName={'Lumos'}
        brandNameSubtitle={'SuperAdmin'}
        roleTitle={status}
        mobileAuthenticatedMenuItems={authenticatedMenuItems}
        onLogInClick={signInHandler}
        showNotifications={false}
        showSignUpButton={false}
        linkTag={Link}
      />
      <LogoutModal open={logoutOpen} onClose={() => setLogoutOpen(false)} />
    </>
  )
}
