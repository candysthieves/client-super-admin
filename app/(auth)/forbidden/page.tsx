import { Forbidden } from '@/_pages/forbidden'
import s from './page.module.scss'

export default function ForbiddenPage() {
  console.log('ForbiddenPage test')
  return (
    <div className={s.pageWrapper}>
      <Forbidden />
    </div>
  )
}
