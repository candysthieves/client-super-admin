import { Avatar, Typography } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import type { Comment } from '../../model/types'
import s from './CommentItem.module.scss'

type CommentItemData = Pick<Comment, 'createdAt' | 'text' | 'username'> &
  Partial<Pick<Comment, 'avatarUrl' | 'likesCount'>>

type CommentItemProps = {
  comment: CommentItemData
  authorHref: string
}

export const CommentItem = ({ comment, authorHref }: CommentItemProps) => {
  return (
    <div className={s.comment}>
      <Link href={authorHref} className={s.commentAvatarLink}>
        <Avatar userName={comment.username} src={comment.avatarUrl ?? ''} size={'s'} delayMs={0} />
      </Link>

      <div className={s.commentBody}>
        <Typography variant={'subtitle2'} className={s.commentText}>
          {comment.username}&nbsp;
        </Typography>

        <Typography variant={'body1'} className={s.commentText}>
          {comment.text}
        </Typography>

        <div className={s.commentMeta}>
          {comment.createdAt && (
            <Typography variant={'caption1'} color={'var(--color-light-900)'}>
              {comment.createdAt}
            </Typography>
          )}

          {comment.likesCount ? (
            <Typography variant={'caption2'} color={'var(--color-light-900)'}>
              Like: {comment.likesCount}
            </Typography>
          ) : null}
        </div>
      </div>
    </div>
  )
}
