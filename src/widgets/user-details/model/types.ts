import type { ModalProps } from '@candy.thieves/ui-kit-lumos'
import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'

export type User = NonNullable<GetUserQuery['user']>

export type UserTabProps = {
  user: User
}

export type InteractOutsideEvent = Parameters<NonNullable<ModalProps['onInteractOutside']>>[0]
