import type { Post } from './post'

export type User = {
  id: string
  username: string
  createdAt: string
  firstName: null | string
  lastName: null | string
  isBanned: boolean
  email: string
  posts: Post[]
}
