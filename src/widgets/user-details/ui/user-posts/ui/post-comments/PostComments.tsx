import { Typography } from '@candy.thieves/ui-kit-lumos'
import type { DomainPost } from '@/entities/post'
import { CommentItem, type Comment } from '@/entities/comment'
import { mockComments } from '../../model/mockData/mockComments'
import s from './PostComments.module.scss'

type PostCommentsProps = {
  post: DomainPost
  comments?: Comment[]
}

// ToDo: remove default value in props ... = mockComments
export const PostComments = ({ post, comments = mockComments }: PostCommentsProps) => {
  const { author, description } = post

  // ToDo: Replace with comment author ID when available in the API.
  const authorHref = `/users/${author.id}`

  const descriptionComment = description
    ? {
        username: author.username || 'Unknown user',
        text: description,
        createdAt: '',
        avatarUrl: author.avatarPreviewUrl?.url,
      }
    : null

  return (
    <div className={s.commentsBlock}>
      {descriptionComment && <CommentItem comment={descriptionComment} authorHref={authorHref} />}

      {comments.length === 0 ? (
        <div className={s.emptyComments}>
          <Typography variant={'body2'}>No comments yet</Typography>

          <Typography variant={'caption1'} color={'var(--color-light-900)'}>
            Be the first to comment
          </Typography>
        </div>
      ) : (
        comments.map(comment => (
          <CommentItem key={comment.id} comment={comment} authorHref={authorHref} />
        ))
      )}
    </div>
  )
}
