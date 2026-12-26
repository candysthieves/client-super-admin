import Skeleton from 'react-loading-skeleton'
import s from './PostCard.module.scss'

const CAPTION_LINES = 3

export const PostCardSkeleton = () => {
  return (
    <div className={s.root}>
      <Skeleton containerClassName={s.imageWrapper} />
      <div className={s.userRow}>
        <Skeleton circle containerClassName={s.skeletonAvatar} height={'100%'} />
        <Skeleton containerClassName={s.username} height={'1rem'} width={'60%'} />
      </div>
      <Skeleton containerClassName={s.skeletonTime} height={'0.75rem'} width={'4rem'} />
      <div className={s.captionWrapper}>
        <Skeleton count={CAPTION_LINES} />
      </div>
    </div>
  )
}
