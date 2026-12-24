'use client'

import type { SearchInputProps } from '@candy.thieves/ui-kit-lumos'
import type { ChangeEvent } from 'react'
import { SearchInput } from '@candy.thieves/ui-kit-lumos'

type SearchProps = Omit<SearchInputProps, 'onChange' | 'value'> & {
  onChange: (value: string) => void
  value: string
}

export const Search = ({ onChange, value, ...props }: SearchProps) => {
  return (
    <SearchInput
      {...props}
      onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
      value={value}
    />
  )
}
