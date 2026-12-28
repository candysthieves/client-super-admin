import { Button, Typography } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { UniversalLottie } from '@/shared/ui/components/UniversalLottie'
import s from './not-found-error.module.scss'

export default function NotFound() {
  return (
    <section className={s.notFoundContainer}>
      <div className={s.notFoundContent}>
        <UniversalLottie animationName={'robot-404-fixed'} className={s.animationWrapper} />

        <Typography variant={'h1'}>Page Not Found</Typography>

        <Typography variant={'body1'} color={'var(--color-light-900)'}>
          Oops! The page you are looking for doesn’t exist or has been moved.
        </Typography>

        <Button as={Link} href={'/users'} variant={'outlined'}>
          Back to Home
        </Button>
      </div>
    </section>
  )
}
