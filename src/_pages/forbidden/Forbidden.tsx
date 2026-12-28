import { Button, Typography } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { UniversalLottie } from '@/shared/ui/components/UniversalLottie'
import s from './Forbidden.module.scss'

export const Forbidden = () => {
  return (
    <section className={s.content}>
      <UniversalLottie animationName={'forbidden403'} className={s.animation} />

      <Typography variant={'h1'}>Access Forbidden</Typography>

      <Typography variant={'body1'} color={'var(--color-light-900)'}>
        You don’t have permission to access this page.
      </Typography>

      <div className={s.actions}>
        <Button as={Link} href={'/users'} variant={'secondary'}>
          Go to home
        </Button>
      </div>
    </section>
  )
}
