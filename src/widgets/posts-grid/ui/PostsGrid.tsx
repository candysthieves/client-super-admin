'use client'

import { Block, Pagination } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { MOCK_POSTS, PostCard } from '@/entities/post'
import {
  BanUserConfirmModal,
  useBanReasons,
  useBanUser,
  USER_ACCESS_CONTROL_ACTION,
} from '@/features/ban-user'
import {
  BAN_ICON_SIZE,
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
} from '../model/constants'
import s from './PostsGrid.module.scss'

export const PostsGrid = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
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

  // Temporary: paginate mocks on the client until the backend provides `query posts`.
  const posts = MOCK_POSTS.slice((page - 1) * pageSize, page * pageSize)
  const totalPages = Math.ceil(MOCK_POSTS.length / pageSize)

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
      <div className={s.grid}>
        {posts.map(post => (
          <PostCard
            href={`/posts?postId=${post.id}`}
            key={post.id}
            post={post}
            userName={`User ${post.userId}`}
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
      {(totalPages > 1 || pageSize !== DEFAULT_PAGE_SIZE) && (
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
        userName={bannedUserId === null ? '' : `User ${bannedUserId}`}
      />
    </>
  )
}
