'use client'

import {
  ActionMenu,
  Scroll,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@candy.thieves/ui-kit-lumos'
import type { AdminPerson } from '@/shared/types'
import { useGetAllAdmins } from '@/features/provide-permissions/model/queries'
import { formatDate } from '@/shared/lib'
import type { AdminPersonFilter } from '../model/types'
import { getAdminActionItems } from '../model/lib'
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
                <TableCell colSpan={6}>Loading...</TableCell>
              </TableRow>
            ) : isAdminsError ? (
              <TableRow>
                <TableCell colSpan={6}>Failed to load admins</TableCell>
              </TableRow>
            ) : admins.length > 0 ? (
              admins.map(admin => (
                <TableRow key={admin.id}>
                  <TableCell>{admin.id}</TableCell>
                  <TableCell>{admin.status}</TableCell>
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
                <TableCell className={s.emptyCell} colSpan={6}>
                  No moderators found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Scroll>
    </div>
  )
}
