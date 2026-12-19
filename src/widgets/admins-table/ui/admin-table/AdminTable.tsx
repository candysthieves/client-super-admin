'use client'

import { Select } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import {
  mapProvidePermissionsDomainError,
  mapProvidePermissionsValidationError,
} from '@/features/provide-permissions/model/lib'
import { useProvidePermissions } from '@/features/provide-permissions/model/mutations'
import { useGetAllPermissions } from '@/features/provide-permissions/model/queries'
import { ManagePermissionsModal } from '@/features/provide-permissions/ui/manage-permissions-modal'
import { ApiError, isErrorResponse } from '@/shared/api'
import { AdminPerson, AdminPersonStatus, ProvidePermissionsRequest } from '@/shared/types'
import { ToastError } from '@/shared/ui'
import type { AdminPersonFilter } from '../../model/types'
import { ADMIN_FILTER_QUERY_PARAMETER, ADMIN_PERSON_FILTER_OPTIONS } from '../../model/constants'
import s from './AdminTable.module.scss'
import { AdminTableContent } from './AdminTableContent'
import { AdminTableSkeleton } from './AdminTableSkeleton'

export const AdminTable = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [selectedModerator, setSelectedModerator] = useState<AdminPerson | null>(null)

  const { data: permissions, isPending: isPermissionsPending } = useGetAllPermissions()

  const { mutate: providePermissions, isPending: isManaging } = useProvidePermissions({
    moderatorId: String(selectedModerator?.id ?? ''),
  })

  const queryFilter = searchParams.get(ADMIN_FILTER_QUERY_PARAMETER)

  const adminFilter: AdminPersonFilter =
    queryFilter === AdminPersonStatus.Admin || queryFilter === AdminPersonStatus.Moderator
      ? queryFilter
      : 'all'

  const handleAdminFilterChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (value === 'all') {
      params.delete(ADMIN_FILTER_QUERY_PARAMETER)
    } else {
      params.set(ADMIN_FILTER_QUERY_PARAMETER, value)
    }

    const queryString = params.toString()

    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    })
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

      {/*<Suspense fallback={<AdminTableSkeleton />}>*/}
      {/*  <AdminTableContent*/}
      {/*    adminFilter={adminFilter}*/}
      {/*    showPermissionsControlAction={showPermissionsControlModal}*/}
      {/*  />*/}
      {/*</Suspense>*/}

      <AdminTableContent
        adminFilter={adminFilter}
        showPermissionsControlAction={showPermissionsControlModal}
      />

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
