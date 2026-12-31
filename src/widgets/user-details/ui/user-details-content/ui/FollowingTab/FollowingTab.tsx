'use client'

import { Typography } from '@candy.thieves/ui-kit-lumos'
import { UserTabProps } from '@/widgets/user-details/model'
import s from './FollowingTab.module.scss'

export const FollowingTab = ({ user }: UserTabProps) => {
  return (
    <div className={s.layout}>
      <Typography color={'var(--color-light-900)'} className={s.emptyMessage}>
        Following content. The implementation will be added soon...
      </Typography>
    </div>
  )
}
