'use client'

import { Button, Typography } from '@candy.thieves/ui-kit-lumos'

type ErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ reset }: ErrorProps) {
  return (
    <section role={'alert'} style={{ textAlign: 'center' }}>
      <Typography color={'var(--color-light-900'} mt={'2rem'} mb={'3rem'}>
        Failed to load user profile
      </Typography>

      <Button onClick={reset} variant={'outlined'}>
        Try again
      </Button>
    </section>
  )
}
