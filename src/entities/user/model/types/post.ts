import type { PostFile } from './postFile'

export type Post = {
  id: string
  description: string
  images: PostFile[]
}
