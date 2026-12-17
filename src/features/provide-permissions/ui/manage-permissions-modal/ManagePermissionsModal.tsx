'use client'

import { Button, Modal, Typography } from '@candy.thieves/ui-kit-lumos'
import { PermissionsCollection, ProvidePermissionsRequest } from '@/shared/types'
import s from './ManagePermissionsModal.module.scss'

type ManagePermissionsModalProps = {
  email?: string
  permissions: PermissionsCollection
  open: boolean
  isPending: boolean
  onCloseAction: () => void
  onConfirmAction: (data: ProvidePermissionsRequest) => void
}

export const ManagePermissionsModal = ({
  email = '',
  open,
  isPending,
  onCloseAction,
  onConfirmAction,
}: ManagePermissionsModalProps) => {
  const onConfirmHandler = async () => {
    onConfirmAction({ permissions: [] })
  }

  return (
    <Modal
      className={s.modal}
      open={open}
      onClose={onCloseAction}
      modalTitle={'Manage Permissions'}
      size={'l'}
      showHeader
      showCloseButton
    >
      <div className={s.content}>
        <Typography variant={'subtitle1'} color={'var(--color-light-100)'}>
          You are configuring the access level for moderator{' '}
          <span className={s.adminEmail}>{email}</span>
        </Typography>

        <div className={s.controls}>
          <Button variant={'outlined'} disabled={isPending} onClick={onCloseAction}>
            Cancel
          </Button>

          <Button variant={'primary'} disabled={isPending} onClick={onConfirmHandler}>
            {isPending ? 'Managing...' : 'Confirm'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
