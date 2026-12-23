import s from './UserDetailsSkeleton.module.scss'

export const UserDetailsSkeleton = () => {
  return (
    <div className={s.userDetailsInfo} aria-busy={'true'} aria-label={'Loading user details'}>
      <div className={s.primaryInfo}>
        <div className={s.avatar} />

        <div className={s.personalData}>
          <div className={s.fullName} />
          <div className={s.username} />
        </div>
      </div>

      <div className={s.additionalInfo}>
        <div className={s.metaData}>
          <div className={s.label} />
          <div className={s.value} />
        </div>

        <div className={s.metaData}>
          <div className={s.label} />
          <div className={s.value} />
        </div>
      </div>
    </div>
  )
}
