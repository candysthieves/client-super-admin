'use client'

import { Button, Modal, Typography } from '@candy.thieves/ui-kit-lumos'
import s from './DeleteUserConfirmModal.module.scss'

type DeleteUserConfirmModalProps = {
  userName?: string
  open: boolean
  isPending: boolean
  onCloseAction: () => void
  onConfirmAction: () => void
}

export const DeleteUserConfirmModal = ({
  userName = '',
  open,
  isPending,
  onCloseAction,
  onConfirmAction,
}: DeleteUserConfirmModalProps) => {
  const handleClose = () => {
    if (isPending) return

    onCloseAction()
  }

  return (
    <Modal
      className={s.modal}
      open={open}
      onClose={handleClose}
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
          <Button variant={'primary'} disabled={isPending} onClick={handleClose}>
            No
          </Button>

          <Button variant={'outlined'} disabled={isPending} onClick={onConfirmAction}>
            {isPending ? 'Deleting user...' : 'Yes'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
