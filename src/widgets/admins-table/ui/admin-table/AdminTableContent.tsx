'use client'

import {
  ActionMenu,
  clsx,
  Scroll,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@candy.thieves/ui-kit-lumos'
import { usePermissions } from '@/features/permissions'
import { useGetAllAdmins } from '@/features/provide-permissions/model/queries'
import { PERMISSIONS } from '@/shared/constants'
import { formatDate } from '@/shared/lib'
import { type AdminPerson, AdminPersonStatus } from '@/shared/types'
import type { AdminPersonFilter } from '../../model/types'
import {
  ADMIN_TABLE_COLUMN_COUNT,
  MODERATORS_LOAD_ERROR_MESSAGE,
  NO_MODERATORS_FOUND_MESSAGE,
} from '../../model/constants'
import { getAdminActionItems } from '../../model/lib'
import { AdminTableSkeleton } from '../admin-table/AdminTableSkeleton'
import s from './AdminTable.module.scss'

type AdminTableContentProps = {
  adminFilter: AdminPersonFilter
  canManageRoles?: boolean
  showPermissionsControlAction: (admin: AdminPerson) => void
}

export const AdminTableContent = ({
  adminFilter,
  canManageRoles = false,
  showPermissionsControlAction,
}: AdminTableContentProps) => {
  const status = adminFilter === 'all' ? undefined : adminFilter

  const {
    data: admins = [],
    isPending: isAdminsPending,
    isError: isAdminsError,
  } = useGetAllAdmins(status)

  return (
    <Scroll orientation={'horizontal'}>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Admin ID</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell>Email</TableHeaderCell>
            <TableHeaderCell>Date added</TableHeaderCell>
            <TableHeaderCell>Date updated</TableHeaderCell>
            {canManageRoles && <TableHeaderCell>Actions</TableHeaderCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {isAdminsPending ? (
            <AdminTableSkeleton hasActionMenu={canManageRoles} />
          ) : isAdminsError ? (
            <TableRow>
              <TableCell colSpan={ADMIN_TABLE_COLUMN_COUNT}>
                {MODERATORS_LOAD_ERROR_MESSAGE}
              </TableCell>
            </TableRow>
          ) : admins.length > 0 ? (
            admins.map(admin => (
              <TableRow key={admin.id}>
                <TableCell>{admin.id}</TableCell>
                <TableCell
                  className={clsx(
                    admin.status === AdminPersonStatus.Admin ? s.adminStatus : s.moderatorStatus
                  )}
                >
                  {admin.status}
                </TableCell>
                <TableCell>{admin.email}</TableCell>
                <TableCell>{formatDate(String(admin.createdAt))}</TableCell>
                <TableCell>{formatDate(String(admin.updatedAt))}</TableCell>
                {canManageRoles && (
                  <TableCell>
                    <ActionMenu
                      ariaLabel={`Actions for ${admin.email}`}
                      items={getAdminActionItems({ admin, showPermissionsControlAction })}
                    />
                  </TableCell>
                )}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={ADMIN_TABLE_COLUMN_COUNT}>
                {NO_MODERATORS_FOUND_MESSAGE}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Scroll>
  )
}
