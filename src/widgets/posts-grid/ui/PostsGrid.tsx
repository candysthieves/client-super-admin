'use client'

import { Block, Pagination } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { MOCK_POSTS, PostCard } from '@/entities/post'
import {
  BanUserConfirmModal,
  useBanReasons,
  useBanUser,
  USER_ACCESS_CONTROL_ACTION,
} from '@/features/ban-user'
import { useDebounce } from '@/shared/lib'
import { Search } from '@/shared/ui'
import {
  BAN_ICON_SIZE,
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  EMPTY_POSTS_TEXT,
  PAGE_SIZE_OPTIONS,
} from '../model/constants'
import s from './PostsGrid.module.scss'

// Temporary: replace with `author.username` when the backend adds it to `Post`.
const getUserName = (userId: number) => `User ${userId}`

export const PostsGrid = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const [searchValue, setSearchValue] = useState(search)
  const debouncedSearch = useDebounce(searchValue).trim()
  const [bannedUserId, setBannedUserId] = useState<null | number>(null)
  const { data: reasons, isPending: isReasonsPending, isError: isReasonsError } = useBanReasons()
  const { mutate: banUser, isPending: isBanPending } = useBanUser(String(bannedUserId ?? ''))
  const reasonOptions = useMemo(
    () =>
      reasons?.map(reason => ({
        id: reason.id,
        value: String(reason.id),
        label: reason.name,
      })) ?? [],
    [reasons]
  )

  const page = Number(searchParams.get('page')) || DEFAULT_PAGE
  const pageSize = Number(searchParams.get('pageSize')) || DEFAULT_PAGE_SIZE

  // Temporary: filter and paginate mocks on the client until the backend provides `query posts`.
  const filteredPosts = MOCK_POSTS.filter(post =>
    getUserName(post.userId).toLowerCase().includes(search.toLowerCase())
  )
  const posts = filteredPosts.slice((page - 1) * pageSize, page * pageSize)
  const totalPages = Math.ceil(filteredPosts.length / pageSize)

  useEffect(() => {
    if (debouncedSearch === search) return

    const params = new URLSearchParams(searchParams)

    if (debouncedSearch) {
      params.set('search', debouncedSearch)
    } else {
      params.delete('search')
    }
    params.set('page', String(DEFAULT_PAGE))
    router.replace(`${pathname}?${params}`, { scroll: false })
  }, [debouncedSearch, pathname, router, search, searchParams])

  const updateQuery = (nextPage: number, nextPageSize: number) => {
    const params = new URLSearchParams(searchParams)

    params.set('page', String(nextPage))
    params.set('pageSize', String(nextPageSize))
    router.push(`${pathname}?${params}`, { scroll: false })
  }

  const handleConfirmBan = (reasonId?: string) => {
    if (!reasonId) return

    banUser({ reasonId: Number(reasonId) }, { onSettled: () => setBannedUserId(null) })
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
      {posts.length > 0 ? (
        <div className={s.grid}>
          {posts.map(post => (
            <PostCard
              href={`/posts?postId=${post.id}`}
              key={post.id}
              post={post}
              userName={getUserName(post.userId)}
              action={
                <button
                  aria-label={'Ban user'}
                  className={s.banButton}
                  onClick={() => setBannedUserId(post.userId)}
                  type={'button'}
                >
                  <Block size={BAN_ICON_SIZE} />
                </button>
              }
            />
          ))}
        </div>
      ) : (
        <p className={s.empty}>{EMPTY_POSTS_TEXT}</p>
      )}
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
        isBanPending={isBanPending}
        isReasonsError={isReasonsError}
        isReasonsPending={isReasonsPending}
        mode={USER_ACCESS_CONTROL_ACTION.ban}
        onCloseAction={() => setBannedUserId(null)}
        onConfirmAction={handleConfirmBan}
        open={bannedUserId !== null}
        options={reasonOptions}
        userName={bannedUserId === null ? '' : getUserName(bannedUserId)}
      />
    </>
  )
}
