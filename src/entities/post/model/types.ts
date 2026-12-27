import { z } from 'zod'
import type { GetUserQuery, PostsSubscription } from '@/shared/api/graphql/generated/graphql'
import { imageSchema, postAuthorSchema, postSchema } from './schemas/post-schemas'

export type Post = PostsSubscription['posts']['items'][number]
export type UserPostItem = NonNullable<NonNullable<GetUserQuery['user']>['posts']>['items'][number]
export type ImageData = z.infer<typeof imageSchema>
export type PostAuthorData = z.infer<typeof postAuthorSchema>
export type DomainPost = z.infer<typeof postSchema>
