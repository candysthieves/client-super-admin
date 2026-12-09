import s from './SortArrows.module.scss'

type Props = {
  direction?: 'asc' | 'desc' | null
}

export const SortArrows = ({ direction = null }: Props) => {
  return (
    <span aria-hidden={'true'} className={s.arrows}>
      <span className={s.arrow} data-active={direction === 'asc'} />
      <span className={s.arrow} data-active={direction === 'desc'} />
    </span>
  )
}
