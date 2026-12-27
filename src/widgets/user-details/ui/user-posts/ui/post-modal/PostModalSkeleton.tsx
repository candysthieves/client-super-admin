import s from './PostModalSkeleton.module.scss'

export const PostModalSkeleton = () => {
  return (
    <div className={s.skeleton} role={'status'} aria-label={'Loading post'}>
      <div className={s.mediaSection}>
        <div className={s.image} />
      </div>

      <div className={s.postInfo}>
        <div className={s.header}>
          <div className={s.avatar} />

          <div className={s.authorInfo}>
            <div className={s.username} />
            <div className={s.subtitle} />
          </div>
        </div>

        <div className={s.comments}>
          <div className={s.comment} />
          <div className={s.comment} />
          <div className={s.comment} />
        </div>

        <div className={s.footer}>
          <div className={s.likes} />
          <div className={s.date} />
        </div>
      </div>
    </div>
  )
}
