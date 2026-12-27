import type { ReactNode } from 'react'
import { Avatar, AvatarBlock, clsx, Scroll, Typography } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import type { DomainPost } from '../../model/types'
import { formatPostDate, getPostImageAreaStyle } from '../../model/lib/utils'
import { mockLikedByUsers } from '../../model/mockData/mockPosts'
import { PostImagesCarousel } from '../../ui/post-images-carousel/PostImagesCarousel'
import { PostActionMenu } from '../post-action-menu/PostActionMenu'
import s from './PostDetails.module.scss'

type PostDetailsProps = {
  post: DomainPost
  onEditAction: () => void
  onDeleteAction: () => void
  isEditing?: boolean
  canEdit?: boolean
  canDelete?: boolean
  showActions?: boolean
  children?: ReactNode
}

export const PostDetails = ({
  post,
  onEditAction,
  onDeleteAction,
  isEditing = false,
  canEdit = true,
  canDelete = true,
  showActions = true,
  children,
}: PostDetailsProps) => {
  const { id, author, images, description, createdAt } = post

  // const deleteLabel= isDeleted ? 'Delete permanently' : 'Delete Post'
  const deleteLabel = 'Delete Post'

  return (
    <div
      className={s.postContainer}
      style={images[0] ? getPostImageAreaStyle(images[0]) : undefined}
    >
      <div className={s.postImageContainer}>
        <PostImagesCarousel images={images} alt={description} />
      </div>

      <div className={s.postInfo}>
        {/* Header */}
        <div className={s.postHeader}>
          <Link href={`/users/${author.id}`} className={s.author}>
            <Avatar
              userName={author.username || ''}
              size={'s'}
              delayMs={0}
              src={author.avatarPreviewUrl?.url || ''}
            />

            <div>
              <Typography variant={'subtitle2'}>{author.username || ''}</Typography>
              <Typography variant={'caption1'}>(the author of this post)</Typography>
            </div>
          </Link>

          {/* TODO: When the posts backend is connected, restore `const isAuthor = !!user && user.id === post.id` and pass isAuthor here. */}
          {showActions && (
            <PostActionMenu
              onEdit={onEditAction}
              onDelete={onDeleteAction}
              canEdit={canEdit}
              canDelete={canDelete}
              deleteLabel={deleteLabel}
            />
          )}
        </div>

        {/* Scrollable: author's description + post-comments */}
        {isEditing ? (
          <div className={s.editSection}>{children}</div>
        ) : (
          <div className={clsx(s.scrollSection, s.scrollSectionGuest)}>
            <Scroll orientation={'vertical'}>{children}</Scroll>
          </div>
        )}

        {/* Footer: likes + date */}
        {!isEditing && (
          <div className={clsx(s.postFooter, s.postFooterGuest)}>
            <div className={s.likes}>
              {/* TODO: wrap in a button that opens a "Liked by" list modal once implemented;
      each user in that list should link to /users/${user.id} */}
              <AvatarBlock users={mockLikedByUsers} />

              <Typography variant={'body2'}>2 243 &quot;Like&quot;</Typography>
            </div>

            <div className={s.date}>
              <Typography variant={'caption1'} color={'var(--color-light-900)'}>
                {formatPostDate(createdAt)}
              </Typography>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
