import { Typography } from '@candy.thieves/ui-kit-lumos'
import { UniversalLottie } from '@/shared/ui/components/UniversalLottie'
import s from './ForbiddenAccessAlert.module.scss'

type ForbiddenAccessAlertProps = {
  message?: string
}

const STANDARD_ALERT_MESSAGE = "You don't have permission to access this content"

export const ForbiddenAccessAlert = ({
  message = STANDARD_ALERT_MESSAGE,
}: ForbiddenAccessAlertProps) => {
  return (
    <section className={s.content}>
      <UniversalLottie animationName={'forbidden403'} className={s.animation} />

      <Typography variant={'h1'}>Access Forbidden</Typography>

      <Typography variant={'body1'} color={'var(--color-light-900)'}>
        {message}
      </Typography>
    </section>
  )
}
