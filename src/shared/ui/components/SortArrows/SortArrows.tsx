import { SortDirection } from '@/shared/types'
import s from './SortArrows.module.scss'

type Props = {
  direction?: null | SortDirection
}

export const SortArrows = ({ direction = null }: Props) => {
  return (
    <span aria-hidden={'true'} className={s.arrows}>
      <span className={s.arrow} data-active={direction === SortDirection.Asc} />
      <span className={s.arrow} data-active={direction === SortDirection.Desc} />
    </span>
  )
}
