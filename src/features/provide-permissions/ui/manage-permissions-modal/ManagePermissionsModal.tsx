'use client'

import { Button, clsx, Modal, Typography } from '@candy.thieves/ui-kit-lumos'
import { useState } from 'react'
import type {
  AdminPerson,
  Permission,
  PermissionDataResponse,
  ProvidePermissionsRequest,
} from '@/shared/types'
import { PERMISSIONS } from '@/shared/constants'
import {
  MODAL_PERMISSIONS_TITLE,
  MODAL_SUBTITLE_ADMIN,
  MODAL_TITLE_ADMIN,
  MODAL_TITLE_MODERATOR,
  SUBMIT_BTN_TITLE_ADMIN,
  SUBMIT_BTN_TITLE_MODERATOR,
  SUBMIT_BTN_TITLE_PENDING,
} from '../../model/lib/constants'
import { PermissionControlBlock } from '../permission-control-block/PermissionControlBlock'
import s from './ManagePermissionsModal.module.scss'

type ManagePermissionsModalProps = {
  moderator: AdminPerson
  permissions: PermissionDataResponse
  open: boolean
  isManagePending: boolean
  isPermissionsPending?: boolean
  onCloseAction: () => void
  onConfirmAction: (data: ProvidePermissionsRequest) => void
}

export const ManagePermissionsModal = ({
  moderator,
  permissions,
  open,
  isManagePending,
  isPermissionsPending = false,
  onCloseAction,
  onConfirmAction,
}: ManagePermissionsModalProps) => {
  const [selectedPermissions, setSelectedPermissions] = useState<Permission[]>(() => [
    ...moderator.permissions,
  ])

  const isSelectedIsAdmin = moderator.permissions.includes(PERMISSIONS.AllSuperAdmin)
  const modalTitle = isSelectedIsAdmin ? MODAL_TITLE_ADMIN : MODAL_TITLE_MODERATOR
  const modalSubTitle = isSelectedIsAdmin ? MODAL_SUBTITLE_ADMIN : null
  const submitBtnText = isSelectedIsAdmin ? SUBMIT_BTN_TITLE_ADMIN : SUBMIT_BTN_TITLE_MODERATOR
  const submitBtnTitle = isManagePending ? SUBMIT_BTN_TITLE_PENDING : submitBtnText

  const handleClose = () => {
    if (isManagePending) return

    onCloseAction()
  }

  const handlePermissionChange = (permission: Permission, checked: boolean) => {
    setSelectedPermissions(current =>
      checked
        ? current.includes(permission)
          ? current
          : [...current, permission]
        : current.filter(item => item !== permission)
    )
  }

  const handleConfirm = () => {
    if (isSelectedIsAdmin) {
      handleClose()
      return
    }

    onConfirmAction({
      permissions: selectedPermissions.filter(
        permission => permission !== PERMISSIONS.AllSuperAdmin
      ),
    })
  }

  return (
    <Modal
      className={s.modal}
      open={open}
      onClose={handleClose}
      modalTitle={MODAL_PERMISSIONS_TITLE}
      size={'s'}
      showHeader
      showCloseButton
    >
      <div className={s.content}>
        <Typography variant={'subtitle1'} color={'var(--color-light-100)'}>
          {modalTitle}
          <span className={clsx(isSelectedIsAdmin ? s.adminEmail : s.moderatorEmail)}>
            {moderator.email}
          </span>
          {modalSubTitle}
        </Typography>

        <PermissionControlBlock
          isAdmin={isSelectedIsAdmin}
          isManagePending={isManagePending}
          isPermissionsPending={isPermissionsPending}
          permissions={permissions}
          selectedPermissions={selectedPermissions}
          permissionChangeAction={handlePermissionChange}
        />

        <div className={s.controls}>
          <Button variant={'outlined'} disabled={isManagePending} onClick={handleClose}>
            Cancel
          </Button>

          <Button
            variant={'primary'}
            disabled={isManagePending || isPermissionsPending}
            onClick={handleConfirm}
          >
            {submitBtnTitle}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
