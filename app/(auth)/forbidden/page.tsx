import { Forbidden } from '@/_pages/forbidden'
import s from './page.module.scss'

export default function ForbiddenPage() {
  return (
    <div className={s.pageWrapper}>
      <Forbidden />
    </div>
  )
}
