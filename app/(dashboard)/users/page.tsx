import { Suspense } from 'react'
import { UsersList } from '@/_pages/users'

const UsersListPage = () => {
  return (
    <Suspense fallback={<div>Loading users...</div>}>
      <UsersList />
    </Suspense>
  )
}

export default UsersListPage
