import { z } from 'zod'

export const imageSchema = z.object({
  fileId: z.uuid(),
  url: z.url(),
  width: z.number().nonnegative(),
  height: z.number().nonnegative(),
})

export const postAuthorSchema = z.object({
  id: z.string(),
  username: z.string(),
  avatarPreviewUrl: imageSchema.nullable(),
})

export const postSchema = z.object({
  id: z.uuid(),
  description: z.string(),
  images: z.array(imageSchema),
  preview: imageSchema.nullable(),
  createdAt: z.string(),
  willBeDeleted: z.string().nullable().optional(),
  author: postAuthorSchema,
})
