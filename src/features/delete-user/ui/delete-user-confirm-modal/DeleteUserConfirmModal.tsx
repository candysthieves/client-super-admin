'use client'

import { Button, Modal, Typography } from '@candy.thieves/ui-kit-lumos'
import s from './DeleteUserConfirmModal.module.scss'

type DeleteUserConfirmModalProps = {
  userName?: string
  open: boolean
  isPending: boolean
  onClose: () => void
  onConfirm: () => void
}

export const DeleteUserConfirmModal = ({
  userName = '',
  open,
  isPending,
  onClose,
  onConfirm,
}: DeleteUserConfirmModalProps) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      modalTitle={'Delete user'}
      size={'s'}
      showHeader
      showCloseButton
    >
      <div className={s.content}>
        <Typography variant={'subtitle1'} color={'var(--color-light-100)'}>
          Are you sure to delete user <span className={s.userName}>{userName}</span>?
        </Typography>

        <div className={s.controls}>
          <Button variant={'primary'} disabled={isPending} onClick={onClose}>
            No
          </Button>

          <Button variant={'outlined'} disabled={isPending} onClick={onConfirm}>
            {isPending ? 'Deleting user...' : 'Yes'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
