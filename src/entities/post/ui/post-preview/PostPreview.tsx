// 'use client'
//
// import Image from 'next/image'
// import Link from 'next/link'
// import { usePathname, useSearchParams } from 'next/navigation'
// import { useState } from 'react'
// import { Post } from '../../model'
// import s from './PostPreview.module.scss'
//
// type PostPreviewProps = {
//   index: number
//   post: Post
//   userId: string
// }
//
// export function PostPreview({ index, post, userId }: PostPreviewProps) {
//   const pathname = usePathname()
//   const searchParams = useSearchParams()
//
//   const [hasImageError, setHasImageError] = useState(false)
//
//   const previewUrl = post.preview?.url ?? ''
//   const [isImageLoading, setIsImageLoading] = useState(Boolean(previewUrl))
//   const showPlaceholder = hasImageError || !previewUrl
//
//   const params = new URLSearchParams(searchParams.toString())
//   params.set('postId', String(post.id))
//
//   const postUrl = `${pathname}?${params.toString()}`
//
//   return (
//     <Link
//       href={postUrl}
//       aria-label={`Open post ${index + 1}`}
//       className={s.postPreview}
//       scroll={false}
//     >
//       {showPlaceholder ? (
//         <span className={s.postPlaceholder} aria-hidden={'true'}>
//           {post.description.slice(0, 1).toUpperCase() ?? 'P'}
//         </span>
//       ) : (
//         <>
//           <Image
//             src={previewUrl}
//             alt={post.description || 'Post'}
//             fill
//             sizes={'(max-width: 640px) 50vw, (max-width: 768px) 33vw, 234px'}
//             className={s.postImage}
//             onLoad={() => setIsImageLoading(false)}
//             onError={() => {
//               setHasImageError(true)
//               setIsImageLoading(false)
//             }}
//           />
//           {isImageLoading && <span className={`${s.skeletonPost} ${s.postImageSkeleton}`} />}
//         </>
//       )}
//     </Link>
//   )
// }

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { UserPostItem } from '../../model/types'
import s from './PostPreview.module.scss'

type PostPreviewProps = {
  index: number
  post: UserPostItem
  href: string
}

export function PostPreview({ index, post, href }: PostPreviewProps) {
  // const pathname = usePathname()
  //
  // const searchParams = useSearchParams()

  const [hasImageError, setHasImageError] = useState(false)

  const previewUrl = post.preview?.url ?? ''
  const [isImageLoading, setIsImageLoading] = useState(Boolean(previewUrl))
  const showPlaceholder = hasImageError || !previewUrl

  // const params = new URLSearchParams(searchParams.toString())
  // params.set('postId', String(post.id))
  //
  // const postUrl = `${pathname}?${params.toString()}`

  return (
    <Link
      href={href}
      aria-label={`Open post ${index + 1}`}
      className={s.postPreview}
      scroll={false}
    >
      {showPlaceholder ? (
        <span className={s.postPlaceholder} aria-hidden={'true'}>
          {post.description.slice(0, 1).toUpperCase() ?? 'P'}
        </span>
      ) : (
        <>
          <Image
            src={previewUrl}
            alt={post.description || 'Post'}
            fill
            sizes={'(max-width: 640px) 50vw, (max-width: 768px) 33vw, 234px'}
            className={s.postImage}
            onLoad={() => setIsImageLoading(false)}
            onError={() => {
              setHasImageError(true)
              setIsImageLoading(false)
            }}
          />
          {isImageLoading && <span className={`${s.skeletonPost} ${s.postImageSkeleton}`} />}
        </>
      )}
    </Link>
  )
}
