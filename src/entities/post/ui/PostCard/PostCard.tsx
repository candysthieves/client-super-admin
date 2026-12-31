'use client'

import { Avatar, Carousel, ReadMore, Typography } from '@candy.thieves/ui-kit-lumos'
import Link from 'next/link'
import { type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { useTimeAgo } from '@/shared/lib'
import type { Post } from '../../model/types'
import s from './PostCard.module.scss'
import { useReadMoreClamp } from './useReadMoreClamp'

const EXPANDED_CAPTION_LINES = 8
const READ_MORE_EXPAND_LABEL = 'Show more'
const READ_MORE_COLLAPSE_LABEL = 'Hide'
const EXPANDED_CAPTION_ELLIPSIS = '..'
const INITIAL_COLLAPSED_LENGTH = 60

const IMAGE_WIDTH = 234
const IMAGE_HEIGHT = 240
const MIN_EXPANDED_IMAGE_HEIGHT = 60

type Props = {
  post: Post
  /** Where the card leads on click (the post view). Built by the caller, the entity knows no routes. */
  href: string
  userName: string
  avatarUrl?: null | string
  /** Slot on the right of the author row, e.g. the ban button from features/ban-user. */
  action?: ReactNode
}

// Clicks on carousel controls (arrows, dots) shouldn't navigate the Link.
const isInteractiveElementTarget = (target: EventTarget | null) =>
  target instanceof Element && !!target.closest('button')

export const PostCard = ({ post, href, userName, avatarUrl, action }: Props) => {
  const captionWrapperRef = useRef<HTMLDivElement>(null)
  const imageWrapperRef = useRef<HTMLDivElement>(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const [imageWidth, setImageWidth] = useState(0)
  const timeAgo = useTimeAgo(String(post.createdAt))
  const slides = useMemo(
    () => (post.images ?? []).filter(image => image !== null).map(image => image.url),
    [post.images]
  )

  const { maxLength, collapsedText, text, expandedHeight, collapsedHeight } = useReadMoreClamp(
    captionWrapperRef,
    `.${s.caption}`,
    post.description,
    {
      collapsedReserve: `... ${READ_MORE_EXPAND_LABEL}`,
      expandedEllipsis: EXPANDED_CAPTION_ELLIPSIS,
      expandedLines: EXPANDED_CAPTION_LINES,
      expandedReserve: `${EXPANDED_CAPTION_ELLIPSIS} ${READ_MORE_COLLAPSE_LABEL}`,
      initialMaxLength: INITIAL_COLLAPSED_LENGTH,
    }
  )

  // Track width so the image can shrink by exactly as much as the caption grows.
  useEffect(() => {
    const element = imageWrapperRef.current

    if (!element) {
      return
    }

    const observer = new ResizeObserver(([entry]) => setImageWidth(entry.contentRect.width))

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const collapsedImageHeight = (imageWidth * IMAGE_HEIGHT) / IMAGE_WIDTH
  const expandedImageHeight = Math.max(
    MIN_EXPANDED_IMAGE_HEIGHT,
    collapsedImageHeight - (expandedHeight - collapsedHeight)
  )

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isInteractiveElementTarget(event.target)) {
      event.preventDefault()
    }
  }

  if (slides.length === 0) {
    return null
  }

  return (
    <div className={s.root} data-expanded={isExpanded}>
      <Link
        aria-label={`Open post by ${userName}`}
        className={s.imageLink}
        href={href}
        onClick={handleClick}
      >
        <div
          className={s.imageWrapper}
          ref={imageWrapperRef}
          style={isExpanded && imageWidth ? { height: `${expandedImageHeight}px` } : undefined}
        >
          {/* Stays mounted while expanded (controls hidden via CSS) to keep the current slide. */}
          <Carousel controlsSize={'s'} slides={slides} />
        </div>
      </Link>
      <div className={s.userRow}>
        <Avatar className={s.avatar} src={avatarUrl ?? ''} userName={userName} />
        <Typography className={s.username} title={userName} variant={'h3'}>
          {userName}
        </Typography>
        {action && <div className={s.action}>{action}</div>}
      </div>
      <Typography className={s.time} color={'var(--color-light-900)'} variant={'caption1'}>
        {timeAgo}
      </Typography>
      <div className={s.captionWrapper} ref={captionWrapperRef}>
        <ReadMore
          className={s.caption}
          collapseLabel={READ_MORE_COLLAPSE_LABEL}
          expandLabel={READ_MORE_EXPAND_LABEL}
          maxLength={maxLength}
          onExpandedChange={setIsExpanded}
          text={isExpanded ? text : collapsedText}
        />
      </div>
    </div>
  )
}
