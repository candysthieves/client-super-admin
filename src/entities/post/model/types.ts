import { z } from 'zod'
import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
import { imageSchema, postAuthorSchema, postSchema } from './schemas/post-schemas'

export type PostFile = {
  fileId: string
  url: string
  width: number
  height: number
}

export type Post = {
  id: string
  description: string
  createdAt: string
  updatedAt: string
  userId: number
  images: (null | PostFile)[] | null
  preview: null | PostFile
}

export type PostsPage = {
  items: Post[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export type UserPostItem = NonNullable<NonNullable<GetUserQuery['user']>['posts']>['items'][number]
export type ImageData = z.infer<typeof imageSchema>
export type PostAuthorData = z.infer<typeof postAuthorSchema>
export type DomainPost = z.infer<typeof postSchema>
