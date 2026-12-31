'use client'

import { Block, Button, clsx, Pagination } from '@candy.thieves/ui-kit-lumos'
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
import { Search } from '@/shared/ui'
import { BAN_ICON_SIZE, EMPTY_POSTS_TEXT, POSTS_ERROR_TEXT } from '../model/constants'
import s from './PostsGrid.module.scss'
import { PostCardsSkeleton } from './PostsGridSkeleton'

export const PostsGrid = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const [searchValue, setSearchValue] = useState(search)
  const debouncedSearch = useDebounce(searchValue).trim()
  const [selectedUser, setSelectedUser] = useState<null | Post['user']>(null)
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

  const { data, error, loading, restart } = usePostsSubscription({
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
              <Button
                aria-label={post.user.isBanned ? 'Unblock user' : 'Ban user'}
                className={clsx(s.banButton, post.user.isBanned && s.banned)}
                onClick={() => setSelectedUser(post.user)}
                type={'button'}
              >
                <Block size={BAN_ICON_SIZE} />
              </Button>
            }
          />
        ))}
      </div>
    )
  }

  const handleConfirmAction = (reasonId?: string) => {
    if (!selectedUser) return

    const callbacks = {
      // Resubscribe to get the updated `isBanned` for every post of this user.
      onSuccess: () => restart(),
      onSettled: () => setSelectedUser(null),
    }

    if (selectedUser.isBanned) {
      unBanUser(undefined, callbacks)
      return
    }

    if (!reasonId) return

    banUser({ reasonId: Number(reasonId) }, callbacks)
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
