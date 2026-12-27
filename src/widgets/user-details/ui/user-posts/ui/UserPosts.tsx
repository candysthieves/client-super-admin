// import { Pagination, Select, Typography } from '@candy.thieves/ui-kit-lumos'
// import { usePathname, useRouter, useSearchParams } from 'next/navigation'
// import { useCallback, useEffect, useMemo } from 'react'
// import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
// import { PostPreview } from '@/entities/post/ui/post-preview/PostPreview'
// import { DEFAULT_PAGE, PAGE_SIZE_OPTIONS } from '@/shared/constants'
// import { SortDirection } from '@/shared/types'
// import {
//   PROFILE_POSTS_TABLE_QUERY_PARAMS,
//   USER_POSTS_SORT_OPTIONS,
//   type UserPostsQuery,
// } from '../../../../user-details/ui/user-posts/model'
// import { createUserPostsQuery, parseUserPostsQuery } from '../../../ui/user-posts/model/url-query'
// import { PostModal } from '../../../ui/user-posts/ui/post-modal/PostModal'
// import s from './UserPosts.module.scss'
//
// type UserPostsProps = {
//   user: GetUserQuery['user']
// }
//
// export const UserPosts = ({ user }: UserPostsProps) => {
//   const router = useRouter()
//   const pathname = usePathname()
//   const searchParams = useSearchParams()
//
//   const query = useMemo(() => parseUserPostsQuery(searchParams), [searchParams])
//   const hasPosts = (user?.posts?.totalCount ?? 0) > 0
//
//   // To add default query params to URI on first visit of the page (select value is not chose yet)
//   useEffect(() => {
//     if (!hasPosts) return
//
//     const currentSortBy = searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy)
//     const currentSortDirection = searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection)
//     const currentPageSize = searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.pageSize)
//
//     if (
//       currentSortBy === query.sortBy &&
//       currentSortDirection === query.sortDirection &&
//       currentPageSize === String(query.pageSize)
//     ) {
//       return
//     }
//
//     const params = new URLSearchParams(searchParams.toString())
//
//     params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy, query.sortBy)
//     params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection, query.sortDirection)
//     params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.pageSize, String(query.pageSize))
//
//     router.replace(`${pathname}?${params.toString()}`, { scroll: false })
//   }, [hasPosts, pathname, query.sortBy, query.sortDirection, query.pageSize, router, searchParams])
//
//   const navigateToQuery = useCallback(
//     (nextQuery: UserPostsQuery) => {
//       router.push(`${pathname}${createUserPostsQuery(searchParams, nextQuery)}`, { scroll: false })
//     },
//     [pathname, router, searchParams]
//   )
//
//   const handlePageChange = (page: number) => {
//     navigateToQuery({ ...query, page })
//   }
//
//   const handlePageSizeChange = (pageSize: number) => {
//     navigateToQuery({
//       ...query,
//       page: DEFAULT_PAGE,
//       pageSize,
//     })
//   }
//
//   const handleSortDirectionChange = (value: string) => {
//     navigateToQuery({
//       ...query,
//       page: DEFAULT_PAGE,
//       sortDirection: value as SortDirection,
//     })
//   }
//
//   if (!user) {
//     return <Typography variant={'h3'}>User not found</Typography>
//   }
//
//   const posts = user.posts?.items || []
//   const totalPages = user.posts?.totalPages ?? 0
//   const hasPostsOnPage = posts.length > 0 // if the URL specifies a page beyond the existing pagination
//   const postId = searchParams.get('postId')
//
//   // ToDo check for (postId: number) in GraphQL
//   const createPostHref = (postId: (typeof posts)[number]['id']) => {
//     const params = new URLSearchParams(searchParams.toString())
//     params.set('postId', String(postId))
//
//     return `${pathname}?${params.toString()}`
//   }
//
//   const handleClosePostModal = () => {
//     const params = new URLSearchParams(searchParams.toString())
//
//     params.delete('postId')
//
//     const queryString = params.toString()
//     const url = queryString ? `${pathname}?${queryString}` : pathname
//
//     router.replace(url, { scroll: false })
//   }
//
//   return (
//     <section className={!hasPosts ? s.emptyPosts : s.postsContent} aria-label={'Posts'}>
//       {hasPosts ? (
//         <>
//           <div className={s.toolbar}>
//             <Select
//               className={s.sortSelect}
//               onValueChange={handleSortDirectionChange}
//               options={USER_POSTS_SORT_OPTIONS}
//               triggerProps={{ 'aria-label': 'Sort posts by creation date' }}
//               value={query.sortDirection}
//             />
//           </div>
//
//           {hasPostsOnPage ? (
//             <div className={s.postsGrid}>
//               {posts.map((post, index) => (
//                 <PostPreview
//                   key={post.id}
//                   index={index}
//                   post={post}
//                   href={createPostHref(post.id)}
//                 />
//               ))}
//             </div>
//           ) : (
//             <Typography
//               className={s.noPostsMessage}
//               color={'var(--color-light-900)'}
//               variant={'body1'}
//             >
//               No posts on this page.
//             </Typography>
//           )}
//         </>
//       ) : (
//         <Typography className={s.noPostsMessage} color={'var(--color-light-900)'} variant={'body1'}>
//           This user has not published any posts yet
//         </Typography>
//       )}
//
//       {hasPosts && totalPages > 1 && (
//         <Pagination
//           className={s.pagination}
//           currentPage={query.page}
//           onPageChange={handlePageChange}
//           onPageSizeChange={handlePageSizeChange}
//           pageCount={totalPages}
//           pageSize={query.pageSize}
//           pageSizeOptions={PAGE_SIZE_OPTIONS}
//         />
//       )}
//
//       {postId && <PostModal postId={postId} open onClose={handleClosePostModal} />}
//     </section>
//   )
// }

import { Pagination, Select, Typography } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo } from 'react'
import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
import { PostPreview } from '@/entities/post'
import { DEFAULT_PAGE, PAGE_SIZE_OPTIONS } from '@/shared/constants'
import { SortDirection } from '@/shared/types'
import {
  PROFILE_POSTS_TABLE_QUERY_PARAMS,
  USER_POSTS_SORT_OPTIONS,
  type UserPostsQuery,
} from '../../../../user-details/ui/user-posts/model'
import { createUserPostsQuery, parseUserPostsQuery } from '../../../ui/user-posts/model/url-query'
import { PostModal } from '../../../ui/user-posts/ui/post-modal/PostModal'
import s from './UserPosts.module.scss'

type UserPostsProps = {
  user: GetUserQuery['user']
}

export const UserPosts = ({ user }: UserPostsProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const query = useMemo(() => parseUserPostsQuery(searchParams), [searchParams])

  const hasPosts = (user?.posts?.totalCount ?? 0) > 0

  // Synchronize default query params with URI on the first visit.
  useEffect(() => {
    if (!hasPosts) return

    const currentSortBy = searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy)
    const currentSortDirection = searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection)
    const currentPageSize = searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.pageSize)

    if (
      currentSortBy === query.sortBy &&
      currentSortDirection === query.sortDirection &&
      currentPageSize === String(query.pageSize)
    ) {
      return
    }

    const params = new URLSearchParams(searchParams.toString())

    params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy, query.sortBy)
    params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection, query.sortDirection)
    params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.pageSize, String(query.pageSize))

    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }, [hasPosts, pathname, query.sortBy, query.sortDirection, query.pageSize, router, searchParams])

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

  const handleClosePostModal = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString())

    params.delete('postId')

    const queryString = params.toString()
    const url = queryString ? `${pathname}?${queryString}` : pathname

    router.replace(url, { scroll: false })
  }, [pathname, router, searchParams])

  const createPostHref = (postId: string) => {
    const params = new URLSearchParams(searchParams.toString())

    params.set('postId', postId)

    return `${pathname}?${params.toString()}`
  }

  if (!user) {
    return <Typography variant={'h3'}>User not found</Typography>
  }

  const posts = user.posts?.items ?? []
  const totalPages = user.posts?.totalPages ?? 0

  const hasPostsOnPage = posts.length > 0
  const postId = searchParams.get('postId')

  return (
    <section className={!hasPosts ? s.emptyPosts : s.postsContent} aria-label={'Posts'}>
      {hasPosts ? (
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

          {hasPostsOnPage ? (
            <div className={s.postsGrid}>
              {posts.map((post, index) => (
                <PostPreview
                  key={post.id}
                  index={index}
                  post={post}
                  href={createPostHref(String(post.id))}
                />
              ))}
            </div>
          ) : (
            <Typography
              className={s.noPostsMessage}
              color={'var(--color-light-900)'}
              variant={'body1'}
            >
              No posts on this page.
            </Typography>
          )}
        </>
      ) : (
        <Typography className={s.noPostsMessage} color={'var(--color-light-900)'} variant={'body1'}>
          This user has not published any posts yet.
        </Typography>
      )}

      {hasPosts && totalPages > 1 && (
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

      {postId && <PostModal key={postId} postId={postId} open onClose={handleClosePostModal} />}
    </section>
  )
}
