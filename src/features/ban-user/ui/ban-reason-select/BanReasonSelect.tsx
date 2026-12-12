'use client'

import { clsx, Select } from '@candy.thieves/ui-kit-lumos'
import type { BanReasonSelectOption } from '../../model/types'
import { getBanReasonSelectPlaceholder } from '../../model/lib'
import s from './BanReasonsSelect.module.scss'

type BanReasonSelectProps = {
  className?: string
  options: BanReasonSelectOption[]
  value?: string
  onChange: (value: string) => void
  disabled?: boolean
  isPending?: boolean
  isError?: boolean
}

export function BanReasonSelect({
  className,
  options,
  value,
  onChange,
  disabled,
  isPending,
  isError,
}: BanReasonSelectProps) {
  const isEmpty = options.length === 0
  const placeholder = getBanReasonSelectPlaceholder({ isPending, isError, isEmpty })

  return (
    <Select
      className={clsx(className, s.banReasonSelect)}
      value={value}
      onValueChange={onChange}
      options={options}
      placeholder={placeholder}
      disabled={disabled || isPending || isError || isEmpty}
      triggerProps={{ 'aria-label': 'Select user ban reason' }}
    />
  )
}
