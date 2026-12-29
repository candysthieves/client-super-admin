import type { ModalProps } from '@candy.thieves/ui-kit-lumos'
import type { ComponentType } from 'react'
import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
import { Permission } from '@/shared/types'

export type User = NonNullable<GetUserQuery['user']>

export type UserTabProps = {
  user: User
}

export type InteractOutsideEvent = Parameters<NonNullable<ModalProps['onInteractOutside']>>[0]

export type UserTabContentConfig = {
  component: ComponentType<UserTabProps>
  permission?: Permission
}
