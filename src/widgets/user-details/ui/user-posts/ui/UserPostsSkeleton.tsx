import { PROFILE_POSTS_PAGE_SIZE } from '../model'
import s from './UserPosts.module.scss'

export function UserPostsSkeletons() {
  return (
    <section aria-busy={'true'} aria-label={'Loading posts'}>
      <div className={s.postsGrid}>
        {Array.from({ length: PROFILE_POSTS_PAGE_SIZE }, (_, index) => (
          <div className={s.skeletonPost} key={index} />
        ))}
      </div>
    </section>
  )
}
