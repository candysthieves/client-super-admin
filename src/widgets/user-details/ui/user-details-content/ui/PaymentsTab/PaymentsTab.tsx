'use client'

import type { UserTabProps } from '../../../../model'
import { UserPaymentsTable } from '../../../../../user-details/ui/user-payments-table/'
import s from './PaymentsTab.module.scss'

export const PaymentsTab = ({ user }: UserTabProps) => {
  return <UserPaymentsTable user={user} />
}
