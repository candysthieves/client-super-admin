import { Avatar, Block, Paid, Typography } from '@candy.thieves/ui-kit-lumos'
import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
import { formatDate } from '@/shared/lib'
import s from './UserDetails.module.scss'

type UserDetailsProps = {
  user: GetUserQuery['user']
}

export const UserDetails = ({ user }: UserDetailsProps) => {
  if (!user) {
    return <Typography variant={'h3'}>User not found</Typography>
  }

  return (
    <div className={s.userDetailsInfo}>
      <div className={s.primaryInfo}>
        <Avatar
          size={'l'}
          userName={user.username}
          src={user.avatarPreviewUrl?.url || ''}
          alt={`${user.username} avatar`}
        />

        <div className={s.personalData}>
          <div className={s.userFullName}>
            <Typography variant={'h2'}>
              {user.firstName} {user.lastName}
            </Typography>
          </div>

          <div className={s.userName}>
            <Typography variant={'h2'}>
              <Typography variant={'link'}>{user.username}</Typography>
            </Typography>
            <div className={s.userStatusBadges}>
              {user.isVerified && <Paid color={'var(--color-accent-100)'} size={18} />}
              {user.isBanned && <Block size={18} color={'var(--color-danger-500)'} />}
            </div>
          </div>
        </div>
      </div>

      <div className={s.additionalInfo}>
        <div className={s.metaData}>
          <Typography variant={'body1'} color={'var(--color-light-900)'}>
            UserID
          </Typography>
          <Typography variant={'subtitle1'} color={'var(--color-light-100)'}>
            {user.id}
          </Typography>
        </div>

        <div className={s.metaData}>
          <Typography variant={'body1'} color={'var(--color-light-900)'}>
            Profile Creation Date
          </Typography>
          <Typography variant={'subtitle1'} color={'var(--color-light-100)'}>
            {formatDate(String(user.createdAt))}
          </Typography>
        </div>
      </div>
    </div>
  )
}
