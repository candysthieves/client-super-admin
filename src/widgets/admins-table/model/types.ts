import { AdminPerson, AdminPersonStatus } from '@/shared/types'

export type AdminPersonFilter = 'all' | AdminPersonStatus

export type AdminPersonFilterOption = {
  label: string
  value: AdminPersonFilter
}

export type GetActionItemsProps = {
  admin: AdminPerson
  showPermissionsControlAction: (admin: AdminPerson) => void
}
