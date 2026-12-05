'use client'

import { Header } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { LogoutModal } from '@/features/auth/logout'
import { useAuth } from '@/features/auth/me/model/hooks'
import { mobileHeaderItems } from '@/shared/navigation'

export const AppHeader = () => {
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const [logoutOpen, setLogoutOpen] = useState(false)

  const signInHandler = () => {
    router.push('/sign-in')
  }

  const authenticatedMenuItems = mobileHeaderItems.map(item =>
    item.id === 'logOut' ? { ...item, onSelect: () => setLogoutOpen(true) } : item
  )

  return (
    <>
      <Header
        isAuthenticated={isAuthenticated}
        brandName={'Lumos SuperAdmin'}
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
