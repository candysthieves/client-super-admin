import { MessageCircleOutline } from '@candy.thieves/ui-kit-lumos'
import s from './PostActions.module.scss'

type Props = {
  showComments?: boolean
  onComment?: () => void
}

export const PostActions = ({ showComments = false, onComment }: Props) => (
  <div className={s.actions}>
    <div className={s.leftActions}>
      {showComments && (
        <button
          type={'button'}
          aria-label={'PostComments'}
          className={s.actionButton}
          onClick={onComment}
        >
          <MessageCircleOutline size={24} />
        </button>
      )}
    </div>
  </div>
)
