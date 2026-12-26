'use client'

import { Button, Typography } from '@candy.thieves/ui-kit-lumos'

type ErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ reset }: ErrorProps) {
  return (
    <section role={'alert'}>
      <Typography variant={'h3'} my={'2rem'}>
        Failed to load user profile.
      </Typography>

      <Button onClick={reset} variant={'primary'}>
        Try again
      </Button>
    </section>
  )
}
