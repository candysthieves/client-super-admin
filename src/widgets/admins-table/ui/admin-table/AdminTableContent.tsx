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
import { useGetAllAdmins } from '@/features/provide-permissions/model/queries'
import { formatDate } from '@/shared/lib'
import { AdminPerson, AdminPersonStatus } from '@/shared/types'
import type { AdminPersonFilter } from '../../model/types'
import {
  ADMIN_TABLE_COLUMN_COUNT,
  ADMIN_TABLE_LOADING_MESSAGE,
  MODERATORS_LOAD_ERROR_MESSAGE,
  NO_MODERATORS_FOUND_MESSAGE,
} from '../../model/constants'
import { getAdminActionItems } from '../../model/lib'
import s from './AdminTable.module.scss'

type AdminTableContentProps = {
  adminFilter: AdminPersonFilter
  showPermissionsControlAction: (admin: AdminPerson) => void
}

export const AdminTableContent = ({
  adminFilter,
  showPermissionsControlAction,
}: AdminTableContentProps) => {
  const status = adminFilter === 'all' ? undefined : adminFilter

  const {
    data: admins = [],
    isPending: isAdminsPending,
    isError: isAdminsError,
  } = useGetAllAdmins(status)

  return (
    <div className={s.tableWrapper}>
      <Scroll orientation={'horizontal'}>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Admin ID</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Email</TableHeaderCell>
              <TableHeaderCell>Date added</TableHeaderCell>
              <TableHeaderCell>Date updated</TableHeaderCell>
              <TableHeaderCell className={s.actionsCell}>Actions</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isAdminsPending ? (
              <TableRow>
                <TableCell colSpan={ADMIN_TABLE_COLUMN_COUNT}>
                  {ADMIN_TABLE_LOADING_MESSAGE}
                </TableCell>
              </TableRow>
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
                  <TableCell className={s.actionsCell}>
                    <ActionMenu
                      ariaLabel={`Actions for ${admin.email}`}
                      items={getAdminActionItems({ admin, showPermissionsControlAction })}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell className={s.emptyCell} colSpan={ADMIN_TABLE_COLUMN_COUNT}>
                  {NO_MODERATORS_FOUND_MESSAGE}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Scroll>
    </div>
  )
}
