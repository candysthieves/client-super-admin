import { Pagination, Select, Typography } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
import { DEFAULT_PAGE, PAGE_SIZE_OPTIONS } from '@/shared/constants'
import { SortDirection } from '@/shared/types'
import {
  USER_POSTS_SORT_OPTIONS,
  type UserPostsQuery,
} from '../../../../user-details/ui/user-posts/model'
import { PostPreview } from '../../../../user-details/ui/user-posts/ui/post-preview/PostPreview'
import { createUserPostsQuery, parseUserPostsQuery } from '../../../ui/user-posts/model/url-query'
import s from './UserPosts.module.scss'

type UserPostsProps = {
  user: GetUserQuery['user']
}

// function PostsSkeletons() {
//   return Array.from({ length: PROFILE_POSTS_PAGE_SIZE }, (_, index) => (
//     <div className={s.skeletonPost} key={index} />
//   ))
// }

export const UserPosts = ({ user }: UserPostsProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const query = useMemo(() => parseUserPostsQuery(searchParams), [searchParams])

  const navigateToQuery = useCallback(
    (nextQuery: UserPostsQuery) => {
      router.push(`${pathname}${createUserPostsQuery(searchParams, nextQuery)}`, { scroll: false })
    },
    [pathname, router, searchParams]
  )

  const handlePageChange = (page: number) => {
    navigateToQuery({ ...query, page })
  }

  const handlePageSizeChange = (pageSize: number) => {
    navigateToQuery({
      ...query,
      page: DEFAULT_PAGE,
      pageSize,
    })
  }

  const handleSortDirectionChange = (value: string) => {
    navigateToQuery({
      ...query,
      page: DEFAULT_PAGE,
      sortDirection: value as SortDirection,
    })
  }

  if (!user) {
    return <Typography variant={'h3'}>User not found</Typography>
  }

  const posts = user.posts?.items || []
  const totalPages = user.posts?.totalPages ?? 0
  const isEmpty = posts.length === 0

  return (
    <section className={isEmpty ? s.emptyPosts : ''} aria-label={'Posts'}>
      {isEmpty ? (
        <Typography color={'var(--color-light-900)'} variant={'body1'}>
          This user has not published any posts yet.
        </Typography>
      ) : (
        <>
          <div className={s.toolbar}>
            <Select
              className={s.sortSelect}
              onValueChange={handleSortDirectionChange}
              options={USER_POSTS_SORT_OPTIONS}
              triggerProps={{ 'aria-label': 'Sort posts by creation date' }}
              value={query.sortDirection}
            />
          </div>
          <div className={s.postsGrid}>
            {posts.map((post, index) => (
              <PostPreview key={post.id} index={index} post={post} userId={String(user.id)} />
            ))}
          </div>
        </>
      )}

      {totalPages > 1 && (
        <Pagination
          className={s.pagination}
          currentPage={query.page}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          pageCount={totalPages}
          pageSize={query.pageSize}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
        />
      )}
    </section>
  )
}
