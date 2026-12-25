'use client'

import { Button, clsx } from '@candy.thieves/ui-kit-lumos'
import { PostDescriptionEditor } from '../post-description-editor/PostDescriptionEditor'
import s from './PostDescriptionEditForm.module.scss'

type PostDescriptionEditFormProps = {
  description: string
  hasChanges: boolean
  onChange: (description: string) => void
  onSave: (description: string) => void
  onCancel: () => void
  isSaving?: boolean
  className?: string
}

export function PostDescriptionEditForm({
  description,
  hasChanges,
  onChange,
  onSave,
  onCancel,
  isSaving = false,
  className,
}: PostDescriptionEditFormProps) {
  // canEdit check guard
  const canSave = hasChanges && !isSaving

  const handleSave = () => {
    if (!canSave) return

    onSave(description)
  }

  return (
    <div className={clsx(s.editForm, className)}>
      <PostDescriptionEditor
        value={description}
        onChange={onChange}
        className={s.descriptionSection}
        textAreaClassName={s.descriptionInput}
        counterClassName={s.counter}
      />

      <div className={s.actions}>
        <Button type={'button'} variant={'text'} onClick={onCancel} disabled={isSaving}>
          Cancel
        </Button>

        <Button type={'button'} variant={'primary'} onClick={handleSave} disabled={!canSave}>
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </div>
  )
}
