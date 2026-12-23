'use client'

import { UserTabProps } from '@/widgets/user-details/model'
import s from './PostsTab.module.scss'

export const PostsTab = ({ user }: UserTabProps) => {
  return <div className={s.layout}>Posts content</div>
}
