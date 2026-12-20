'use client'

import { Button, Modal, Typography } from '@candy.thieves/ui-kit-lumos'
import { useState } from 'react'
import {
  BanReasonSelectOption,
  USER_ACCESS_CONTROL_ACTION,
  USER_ACCESS_CONTROL_DICTIONARY,
  UserAccessControlAction,
  UserAccessControlDictionary,
} from '../../model'
import { BanReasonSelect } from '../ban-reason-select'
import s from './BanUserConfirmModal.module.scss'

type BanUserConfirmModalProps = {
  userName?: string
  open: boolean
  mode: UserAccessControlAction
  onCloseAction: () => void
  onConfirmAction: (reasonId?: string) => void
  options: BanReasonSelectOption[]
  isBanPending: boolean
  isReasonsPending: boolean
  isReasonsError: boolean
}

export const BanUserConfirmModal = ({
  userName = '',
  open,
  mode,
  onCloseAction,
  onConfirmAction,
  options,
  isBanPending,
  isReasonsPending,
  isReasonsError,
}: BanUserConfirmModalProps) => {
  const [reasonId, setReasonId] = useState<string>('')
  const isUnban = mode === USER_ACCESS_CONTROL_ACTION.unban
  const dictionary: UserAccessControlDictionary = USER_ACCESS_CONTROL_DICTIONARY[mode]

  const handleClose = () => {
    if (isBanPending) return

    setReasonId('')
    onCloseAction()
  }

  const handleConfirm = () => {
    onConfirmAction(isUnban ? undefined : reasonId)
    setReasonId('')
  }

  return (
    <Modal
      className={s.modal}
      open={open}
      onClose={handleClose}
      modalTitle={dictionary.modalTitle}
      size={'m'}
      showHeader
      showCloseButton
    >
      <div className={s.content}>
        <Typography variant={'subtitle1'} color={'var(--color-light-100)'} mb={'1.125rem'}>
          {dictionary.description} <span className={s.userName}>{userName}</span>?
        </Typography>

        {mode === USER_ACCESS_CONTROL_ACTION.ban && (
          <BanReasonSelect
            options={options}
            value={reasonId}
            onChangeAction={setReasonId}
            isPending={isReasonsPending}
            isError={isReasonsError}
          />
        )}

        <div className={s.controls}>
          <Button variant={'primary'} disabled={isBanPending} onClick={handleClose}>
            {dictionary.cancelButton}
          </Button>

          <Button
            variant={'outlined'}
            disabled={
              isBanPending ||
              (!isUnban &&
                (isReasonsPending || isReasonsError || options.length === 0 || !reasonId))
            }
            onClick={handleConfirm}
          >
            {isBanPending ? dictionary.pendingButton : dictionary.confirmButton}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
