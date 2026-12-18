'use client'

import { Select } from '@candy.thieves/ui-kit-lumos'
import { Suspense, useState } from 'react'
import type { AdminPerson, ProvidePermissionsRequest } from '@/shared/types'
import {
  mapProvidePermissionsValidationError,
  mapProvidePermissionsDomainError,
} from '@/features/provide-permissions/model/lib'
import { useProvidePermissions } from '@/features/provide-permissions/model/mutations'
import { useGetAllPermissions } from '@/features/provide-permissions/model/queries'
import { ManagePermissionsModal } from '@/features/provide-permissions/ui/manage-permissions-modal'
import { ApiError, isErrorResponse } from '@/shared/api'
import { ToastError } from '@/shared/ui'
import type { AdminPersonFilter } from '../../model/types'
import { ADMIN_PERSON_FILTER_OPTIONS, DEFAULT_ADMIN_PAGE_SIZE } from '../../model/constants'
import s from './AdminTable.module.scss'
import { AdminTableContent } from './AdminTableContent'
import { AdminTableSkeleton } from './AdminTableSkeleton'

export const AdminTable = () => {
  const [adminFilter, setAdminFilter] = useState<AdminPersonFilter>('all')
  const [selectedModerator, setSelectedModerator] = useState<AdminPerson | null>(null)

  const { data: permissions, isPending: isPermissionsPending } = useGetAllPermissions()

  const { mutate: providePermissions, isPending: isManaging } = useProvidePermissions({
    moderatorId: String(selectedModerator?.id ?? ''),
  })

  const handleAdminFilterChange = (value: string) => {
    setAdminFilter(value as AdminPersonFilter)
  }

  const showPermissionsControlModal = (admin: AdminPerson) => {
    setSelectedModerator(admin)
  }

  const handleConfirmManagePermissions = (data: ProvidePermissionsRequest) => {
    if (!selectedModerator) return

    providePermissions(data, {
      onSuccess: () => {
        setSelectedModerator(null)
      },
      onError: error => {
        if (error instanceof ApiError && isErrorResponse(error.data)) {
          const isValidationError = mapProvidePermissionsValidationError(error)
          const isDomainError = mapProvidePermissionsDomainError(error)

          if (isValidationError) {
            ToastError({
              title: 'Validation Error',
              messages: error.data.errorsMessages,
            })
          } else if (isDomainError) {
            ToastError({
              title: 'Domain Error',
              messages: error.data.errorsMessages,
            })
          }
          return
        }
        ToastError({ messages: 'Something went wrong. Please try again.' })
      },
    })
  }

  const handleCloseManagePermissions = () => {
    if (isManaging) return

    setSelectedModerator(null)
  }

  return (
    <div className={s.permissionsContent}>
      <Select
        className={s.statusSelect}
        options={ADMIN_PERSON_FILTER_OPTIONS}
        value={adminFilter}
        onValueChange={handleAdminFilterChange}
      />

      <Suspense fallback={<AdminTableSkeleton />}>
        <AdminTableContent
          adminFilter={adminFilter}
          showPermissionsControlAction={showPermissionsControlModal}
        />
      </Suspense>

      {selectedModerator && (
        <ManagePermissionsModal
          key={selectedModerator.id} // is used to remount ManagePermissionsModal on moderator change to update current moderator's permissions
          moderator={selectedModerator}
          permissions={permissions ?? []}
          open={!!selectedModerator}
          isManagePending={isManaging}
          isPermissionsPending={isPermissionsPending}
          onCloseAction={handleCloseManagePermissions}
          onConfirmAction={handleConfirmManagePermissions}
        />
      )}
    </div>
  )
}
