import Skeleton from 'react-loading-skeleton'
import { PostCardSkeleton } from '@/entities/post'
import { DEFAULT_PAGE_SIZE } from '@/shared/constants'
import s from './PostsGrid.module.scss'

type SkeletonProps = {
  cardCount?: number
}

export const PostCardsSkeleton = ({ cardCount = DEFAULT_PAGE_SIZE }: SkeletonProps) => {
  return (
    <div className={s.grid}>
      {Array.from({ length: cardCount }).map((_, index) => (
        <PostCardSkeleton key={index} />
      ))}
    </div>
  )
}

export const PostsGridSkeleton = ({ cardCount }: SkeletonProps) => {
  return (
    <>
      <div className={s.search}>
        <Skeleton containerClassName={s.searchSkeleton} height={'100%'} />
      </div>
      <PostCardsSkeleton cardCount={cardCount} />
    </>
  )
}
