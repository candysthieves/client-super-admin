'use client'

import { CircularProgress, Modal, Typography } from '@candy.thieves/ui-kit-lumos'
import { useState } from 'react'
import { PostDetails, usePost } from '@/entities/post'
import { ConfirmDeletePostModal } from '@/features/delete-post'
import { useDeletePost } from '@/features/delete-post/model'
import { ConfirmCloseModal, PostDescriptionEditForm } from '@/features/edit-post'
import { useEditPost } from '@/features/edit-post/model'
import { usePermissions } from '@/features/permissions'
import { PERMISSIONS } from '@/shared/constants'
import { ForbiddenAccessAlert } from '@/shared/ui'
import { STANDARD_POST_MESSAGE_ALERT } from '@/widgets/user-details/ui/user-posts/model'
import type { InteractOutsideEvent } from '../../../../model'
import type { PostModalState } from '../../../user-posts/model/types'
import { PostComments } from '../post-comments/PostComments'
import s from './PostModal.module.scss'
import { PostModalSkeleton } from './PostModalSkeleton'

type PostModalProps = {
  postId: string
  open: boolean
  onClose: () => void
}

export const PostModal = ({ postId, open, onClose }: PostModalProps) => {
  const [mode, setMode] = useState<PostModalState>('view')
  const [description, setDescription] = useState('')
  const [isConfirmCloseOpen, setIsConfirmCloseOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const { can, canAny, isReady } = usePermissions()

  const canReadPost = isReady && can(PERMISSIONS.PostsRead)
  const canEditPost = isReady && can(PERMISSIONS.PostsEdit)
  const canDeletePost = isReady && can(PERMISSIONS.PostsDelete)
  const canAnyInActionMenu = isReady && canAny([PERMISSIONS.PostsEdit, PERMISSIONS.PostsDelete])

  const { data: post, isPending, isError } = usePost(postId)
  const { mutate: deletePost, isPending: isDeleting } = useDeletePost(post?.author.id)
  const { mutate: editPost, isPending: isEditing } = useEditPost()

  const initialDescription = post?.description ?? ''
  const hasChanges = description !== initialDescription

  const handleOpenDeleteModal = () => {
    setIsDeleteModalOpen(true)
  }

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false)
  }

  const handleConfirmDelete = () => {
    setIsDeleteModalOpen(false)

    deletePost(postId, {
      onSuccess: () => {
        setIsDeleteModalOpen(false)
        onClose()
      },
    })
  }

  const handleEditPost = () => {
    if (!post) return

    setDescription(post.description ?? '')
    setMode('edit')
  }

  const handleCancelEditPost = () => {
    setMode('view')
  }

  const handleSaveDescription = (description: string) => {
    if (!post) return

    editPost(
      { postId: post.id, description },
      {
        onSuccess: () => {
          setMode('view')
        },
      }
    )
  }

  const closePostModal = () => {
    setIsConfirmCloseOpen(false)
    setIsDeleteModalOpen(false)
    setMode('view')
    onClose()
  }

  const handleClose = () => {
    if (mode === 'edit' && hasChanges) {
      setIsConfirmCloseOpen(true)
      return
    }

    closePostModal()
    // setMode('view') here is not needed, because it restores to 'view' value automatically
    // due to rerender of PostModal when new post opens
  }

  const handleInteractOutside = (event: InteractOutsideEvent) => {
    if (mode !== 'edit' || !hasChanges) return

    event.preventDefault()
    setIsConfirmCloseOpen(true)
  }

  const handleDiscardChanges = () => {
    closePostModal()
  }

  const handleKeepEditing = () => {
    setIsConfirmCloseOpen(false)
  }

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        onInteractOutside={handleInteractOutside}
        size={canReadPost ? 'xl' : 'm'}
        closeButtonOutside
        fullSize
        className={s.modal}
      >
        <div className={s.modalContent}>
          {!isReady ? (
            <PostModalSkeleton />
          ) : !canReadPost ? (
            <ForbiddenAccessAlert message={STANDARD_POST_MESSAGE_ALERT} />
          ) : isPending ? (
            <PostModalSkeleton />
          ) : isError || !post ? (
            <Typography variant={'h3'}>Post not found</Typography>
          ) : (
            <PostDetails
              post={post}
              onEditAction={handleEditPost}
              onDeleteAction={handleOpenDeleteModal}
              canEdit={mode === 'view' && canEditPost}
              canDelete={canDeletePost}
              showActions={mode === 'view' && canAnyInActionMenu}
              isEditing={mode === 'edit'}
            >
              {mode === 'view' ? (
                <PostComments post={post} />
              ) : (
                <PostDescriptionEditForm
                  description={description}
                  hasChanges={hasChanges}
                  isSaving={isEditing}
                  onChange={setDescription}
                  onSave={handleSaveDescription}
                  onCancel={handleCancelEditPost}
                />
              )}
            </PostDetails>
          )}

          {canReadPost && (isDeleting || isEditing) && (
            <div className={s.loadSpinner}>
              <CircularProgress size={'lg'} color={'success'} />
            </div>
          )}
        </div>
      </Modal>

      <ConfirmDeletePostModal
        open={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
      />

      <ConfirmCloseModal
        open={isConfirmCloseOpen}
        onConfirm={handleDiscardChanges}
        onCancel={handleKeepEditing}
      />
    </>
  )
}
