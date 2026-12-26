import Skeleton from 'react-loading-skeleton'
import { PostCardSkeleton } from '@/entities/post'
import { DEFAULT_PAGE_SIZE } from '../model/constants'
import s from './PostsGrid.module.scss'

export const PostsGridSkeleton = ({ cardCount = DEFAULT_PAGE_SIZE }: { cardCount?: number }) => {
  return (
    <>
      <div className={s.search}>
        <Skeleton containerClassName={s.searchSkeleton} height={'100%'} />
      </div>
      <div className={s.grid}>
        {Array.from({ length: cardCount }).map((_, index) => (
          <PostCardSkeleton key={index} />
        ))}
      </div>
    </>
  )
}
