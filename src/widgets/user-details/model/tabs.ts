import { BillPay, EyeOutline, ImageOutline, PersonOutline } from '@candy.thieves/ui-kit-lumos'
import { ComponentPropsWithoutRef, ComponentType } from 'react'

export const USER_DETAILS_PARTS = ['posts', 'payments', 'followers', 'following'] as const

export type UserDetailsPart = (typeof USER_DETAILS_PARTS)[number]

export const DEFAULT_USER_DETAILS_PART: UserDetailsPart = 'posts'

export const USER_DETAILS_TAB_LABELS: Record<UserDetailsPart, string> = {
  posts: 'Posts',
  payments: 'Payments',
  followers: 'Followers',
  following: 'Following',
}

type TabIconComponent = ComponentType<ComponentPropsWithoutRef<'svg'>> // или ComponentType<{}>

export const USER_DETAILS_TAB_ICONS: Record<UserDetailsPart, TabIconComponent> = {
  posts: ImageOutline,
  payments: BillPay,
  followers: EyeOutline,
  following: PersonOutline,
}
