import { Checkbox, Scroll, Typography } from '@candy.thieves/ui-kit-lumos'
import type { Permission, PermissionDataResponse } from '@/shared/types'
import { PERMISSIONS } from '@/shared/constants'
import { LOADING_PERMISSIONS_MESSAGE, NO_PERMISSIONS_MESSAGE } from '../../model/lib/'
import s from './PermissionControlBlock.module.scss'

type PermissionControlBlockProps = {
  isAdmin?: boolean
  isManagePending?: boolean
  isPermissionsPending?: boolean
  permissions: PermissionDataResponse
  selectedPermissions: Permission[]
  permissionChangeAction: (permission: Permission, checked: boolean) => void
}

export const PermissionControlBlock = ({
  isAdmin,
  isManagePending,
  isPermissionsPending,
  permissions,
  selectedPermissions,
  permissionChangeAction,
}: PermissionControlBlockProps) => {
  return (
    <div className={s.permissionsScroll}>
      <Scroll orientation={'vertical'}>
        <div className={s.permissionsList}>
          {isPermissionsPending ? (
            <Typography>{LOADING_PERMISSIONS_MESSAGE}</Typography>
          ) : permissions.length > 0 ? (
            permissions.map(
              ({ id, code, description }) =>
                code !== PERMISSIONS.AllSuperAdmin && (
                  <div key={id} className={s.permissionItem}>
                    <Checkbox
                      checked={isAdmin ? true : selectedPermissions.includes(code)}
                      disabled={isManagePending || isAdmin}
                      onCheckedChange={checked => permissionChangeAction(code, checked)}
                      label={
                        <span className={s.permissionInfo}>
                          <span className={s.permissionCode}>{code}</span>
                          <span>{description}</span>
                        </span>
                      }
                    />
                  </div>
                )
            )
          ) : (
            <Typography>{NO_PERMISSIONS_MESSAGE}</Typography>
          )}
        </div>
      </Scroll>
    </div>
  )
}
