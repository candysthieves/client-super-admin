'use client'

import { Button, Modal, Typography } from '@candy.thieves/ui-kit-lumos'
import { useState } from 'react'
import type { BanReasonSelectOption } from '../../model'
import { BanReasonSelect } from '../ban-reason-select'
import s from './BanUserConfirmModal.module.scss'

type BanUserConfirmModalProps = {
  userName?: string
  open: boolean
  onCloseAction: () => void
  onConfirmAction: (reasonId: string) => void
  options: BanReasonSelectOption[]
  isBanPending: boolean
  isReasonsPending: boolean
  isReasonsError: boolean
}

export const BanUserConfirmModal = ({
  userName = '',
  open,
  onCloseAction,
  onConfirmAction,
  options,
  isBanPending,
  isReasonsPending,
  isReasonsError,
}: BanUserConfirmModalProps) => {
  const [reasonId, setReasonId] = useState<string>('')

  const handleClose = () => {
    setReasonId('')
    onCloseAction()
  }

  return (
    <Modal
      className={s.modal}
      open={open}
      onClose={handleClose}
      modalTitle={'Ban user'}
      size={'m'}
      showHeader
      showCloseButton
    >
      <div className={s.content}>
        <Typography variant={'subtitle1'} color={'var(--color-light-100)'} mb={'1.125rem'}>
          Are you sure to ban this user, <span className={s.userName}>{userName}</span>?
        </Typography>

        <BanReasonSelect
          className={s.banReasonSelect}
          options={options}
          value={reasonId}
          onChange={setReasonId}
          isPending={isReasonsPending}
          isError={isReasonsError}
        />

        <div className={s.controls}>
          <Button variant={'primary'} disabled={isBanPending} onClick={handleClose}>
            No
          </Button>

          <Button
            variant={'outlined'}
            disabled={
              isBanPending ||
              isReasonsPending ||
              isReasonsError ||
              options.length === 0 ||
              !reasonId
            }
            onClick={() => onConfirmAction(reasonId)}
          >
            {isBanPending ? 'Banning...' : 'Yes'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
