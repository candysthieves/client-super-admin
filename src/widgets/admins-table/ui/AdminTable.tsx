'use client'

import { Select } from '@candy.thieves/ui-kit-lumos'
import { Suspense, useState } from 'react'
import type { AdminPerson, ProvidePermissionsRequest } from '@/shared/types'
import { useProvidePermissions } from '@/features/provide-permissions/model/mutations'
import { ManagePermissionsModal } from '@/features/provide-permissions/ui/manage-permissions-modal'
import type { AdminPersonFilter } from '../model/types'
import { ADMIN_PERSON_FILTER_OPTIONS, DEFAULT_ADMIN_PAGE_SIZE } from '../model/constants'
import { AdminTableContent } from './AdminTableContent'
import { AdminTableSkeleton } from './AdminTableSkeleton'

export const AdminTable = () => {
  const [adminFilter, setAdminFilter] = useState<AdminPersonFilter>('all')
  const [selectedModerator, setSelectedModerator] = useState<AdminPerson | null>(null)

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
    })
  }

  const handleCloseManagePermissions = () => {
    if (isManaging) return

    setSelectedModerator(null)
  }

  return (
    <>
      <Select
        options={ADMIN_PERSON_FILTER_OPTIONS}
        value={adminFilter}
        onValueChange={handleAdminFilterChange}
      />

      <Suspense fallback={<AdminTableSkeleton rowCount={DEFAULT_ADMIN_PAGE_SIZE} />}>
        <AdminTableContent
          adminFilter={adminFilter}
          showPermissionsControlAction={showPermissionsControlModal}
        />
      </Suspense>

      <ManagePermissionsModal
        email={selectedModerator?.email}
        permissions={selectedModerator?.permissions ?? []}
        open={!!selectedModerator}
        isPending={isManaging}
        onCloseAction={handleCloseManagePermissions}
        onConfirmAction={handleConfirmManagePermissions}
      />
    </>
  )
}
