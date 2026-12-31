'use client'

import { CombinedGraphQLErrors } from '@apollo/client/errors'
import { useApolloClient } from '@apollo/client/react'
import { Block, Pagination } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { type Post, PostCard, usePostsSubscription } from '@/entities/post'
import {
  BanUserConfirmModal,
  useBanReasons,
  useBanUser,
  useUnBanUser,
  USER_ACCESS_CONTROL_ACTION,
} from '@/features/ban-user'
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@/shared/constants'
import { useDebounce } from '@/shared/lib'
import { parsePageSize, parsePositiveInteger, setQueryParam } from '@/shared/lib/utils'
import { Search, ToastError } from '@/shared/ui'
import { USER_BAN_STATUS } from '../api/user-ban-status'
import {
  BAN_ICON_SIZE,
  BAN_STATUS_ERROR_TEXT,
  EMPTY_POSTS_TEXT,
  POSTS_ERROR_TEXT,
} from '../model/constants'
import s from './PostsGrid.module.scss'
import { PostCardsSkeleton } from './PostsGridSkeleton'

type SelectedUser = {
  isBanned: boolean
} & Post['user']

export const PostsGrid = () => {
  const apolloClient = useApolloClient()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const [searchValue, setSearchValue] = useState(search)
  const debouncedSearch = useDebounce(searchValue).trim()
  const [selectedUser, setSelectedUser] = useState<null | SelectedUser>(null)
  const [isStatusPending, setIsStatusPending] = useState(false)
  const { data: reasons, isPending: isReasonsPending, isError: isReasonsError } = useBanReasons()
  const { mutate: banUser, isPending: isBanPending } = useBanUser(selectedUser?.userId ?? '')
  const { mutate: unBanUser, isPending: isUnBanPending } = useUnBanUser(selectedUser?.userId ?? '')
  const reasonOptions = useMemo(
    () =>
      reasons?.map(reason => ({
        id: reason.id,
        value: String(reason.id),
        label: reason.name,
      })) ?? [],
    [reasons]
  )

  const page = parsePositiveInteger(searchParams.get('page'), DEFAULT_PAGE)
  const pageSize = parsePageSize(searchParams.get('pageSize'))

  const { data, error, loading } = usePostsSubscription({
    page,
    pageSize,
    searchByUsername: search || undefined,
  })
  const posts = data?.posts.items ?? []
  const totalPages = data?.posts.totalPages ?? 0

  useEffect(() => {
    if (debouncedSearch === search) return

    const params = new URLSearchParams(searchParams)

    setQueryParam(params, 'search', debouncedSearch, '')
    params.delete('page')
    router.replace(`${pathname}?${params}`, { scroll: false })
  }, [debouncedSearch, pathname, router, search, searchParams])

  const updateQuery = (nextPage: number, nextPageSize: number) => {
    const params = new URLSearchParams(searchParams)

    setQueryParam(params, 'page', String(nextPage), String(DEFAULT_PAGE))
    setQueryParam(params, 'pageSize', String(nextPageSize), String(DEFAULT_PAGE_SIZE))
    router.push(`${pathname}?${params}`, { scroll: false })
  }

  // The modal opens only when the status is known, so we never offer the wrong action.
  const handleBanClick = async (user: Post['user']) => {
    setIsStatusPending(true)

    try {
      const { data } = await apolloClient.query({
        fetchPolicy: 'network-only',
        query: USER_BAN_STATUS,
        variables: { id: Number(user.userId) },
      })

      if (!data?.user) throw new Error('User not found')

      setSelectedUser({ ...user, isBanned: data.user.isBanned })
    } catch (statusError) {
      // GraphQL errors are already shown by the Apollo error link.
      if (!CombinedGraphQLErrors.is(statusError)) {
        ToastError({ messages: BAN_STATUS_ERROR_TEXT })
      }
    } finally {
      setIsStatusPending(false)
    }
  }

  const renderPosts = () => {
    if (loading) return <PostCardsSkeleton cardCount={pageSize} />
    if (error && !data) return <p className={s.empty}>{POSTS_ERROR_TEXT}</p>
    if (posts.length === 0) return <p className={s.empty}>{EMPTY_POSTS_TEXT}</p>

    return (
      <div className={s.grid}>
        {posts.map(post => (
          <PostCard
            href={`/posts?postId=${post.id}`}
            key={post.id}
            post={post}
            userName={post.user.username}
            avatarUrl={post.user.avatarPreviewUrl?.url}
            action={
              <button
                aria-label={'Ban or unblock user'}
                className={s.banButton}
                disabled={isStatusPending}
                onClick={() => handleBanClick(post.user)}
                type={'button'}
              >
                <Block size={BAN_ICON_SIZE} />
              </button>
            }
          />
        ))}
      </div>
    )
  }

  const handleConfirmAction = (reasonId?: string) => {
    if (!selectedUser) return

    const onSettled = () => setSelectedUser(null)

    if (selectedUser.isBanned) {
      unBanUser(undefined, { onSettled })
      return
    }

    if (!reasonId) return

    banUser({ reasonId: Number(reasonId) }, { onSettled })
  }

  return (
    <>
      <div className={s.search}>
        <Search
          aria-label={'Search posts by username'}
          onChange={setSearchValue}
          placeholder={'Search by username'}
          value={searchValue}
        />
      </div>
      {renderPosts()}
      {totalPages > 0 && (totalPages > 1 || pageSize !== DEFAULT_PAGE_SIZE) && (
        <Pagination
          className={s.pagination}
          currentPage={page}
          onPageChange={nextPage => updateQuery(nextPage, pageSize)}
          onPageSizeChange={nextPageSize => updateQuery(DEFAULT_PAGE, nextPageSize)}
          pageCount={totalPages}
          pageSize={pageSize}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
        />
      )}
      <BanUserConfirmModal
        isBanPending={isBanPending || isUnBanPending}
        isReasonsError={isReasonsError}
        isReasonsPending={isReasonsPending}
        mode={
          selectedUser?.isBanned ? USER_ACCESS_CONTROL_ACTION.unban : USER_ACCESS_CONTROL_ACTION.ban
        }
        onCloseAction={() => setSelectedUser(null)}
        onConfirmAction={handleConfirmAction}
        open={selectedUser !== null}
        options={reasonOptions}
        userName={selectedUser?.username}
      />
    </>
  )
}
