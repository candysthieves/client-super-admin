'use client'

import { Tabs } from '@candy.thieves/ui-kit-lumos'
import { useRouter } from 'next/navigation'
import {
  USER_DETAILS_PARTS,
  USER_DETAILS_TAB_ICONS,
  USER_DETAILS_TAB_LABELS,
  type UserDetailsPart,
} from '../../../model/tabs'
import s from './UserDetailsTabs.module.scss'

type UserDetailsTabsProps = {
  userId: string
  part?: UserDetailsPart
}

export const UserDetailsTabs = ({ userId, part }: UserDetailsTabsProps) => {
  const router = useRouter()

  const tabs = USER_DETAILS_PARTS.map(value => {
    const IconComponent = USER_DETAILS_TAB_ICONS[value]

    return {
      value,
      label: USER_DETAILS_TAB_LABELS[value],
      // Если иконка есть в объекте, рендерим её как JSX-компонент
      icon: IconComponent ? <IconComponent /> : null,
      content: null,
    }
  })

  const handleValueChange = (value: string) => {
    router.replace(`/users/${userId}?part=${value}`)
  }

  return <Tabs className={s.tabs} onValueChange={handleValueChange} tabs={tabs} value={part} />
}
