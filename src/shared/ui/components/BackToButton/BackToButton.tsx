'use client'

import { Button } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { type ReactNode, useState } from 'react'

type BackToButtonProps = {
  title?: string
  href?: string
  icon?: ReactNode
}

export const BackToButton = ({ title = 'Back', href = '/users', icon }: BackToButtonProps) => {
  const [isHovered, setIsHovered] = useState(false)

  const backToButtonStyles = {
    margin: '1.5rem 0',
    padding: 0,
    color: isHovered ? 'var(--color-light-700)' : 'var(--color-light-100)',
    transition: 'color 0.25s ease',
  }

  return (
    <Button
      type={'button'}
      variant={'text'}
      style={backToButtonStyles}
      as={Link}
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {icon}
      {title}
    </Button>
  )
}
