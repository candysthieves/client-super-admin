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
