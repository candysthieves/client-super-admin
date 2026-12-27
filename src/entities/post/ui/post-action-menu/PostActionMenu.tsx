import { ActionMenu, EditOutline, TrashOutline } from '@candy.thieves/ui-kit-lumos'

type Props = {
  onEdit?: () => void
  onDelete?: () => void
  canEdit?: boolean
  canDelete?: boolean
  deleteLabel?: string
}

export const PostActionMenu = ({
  onEdit = () => {},
  onDelete = () => {},
  canEdit = false,
  canDelete = false,
  deleteLabel = 'Delete Post',
}: Props) => {
  return (
    <ActionMenu
      ariaLabel={'Open post actions'}
      items={[
        ...(canEdit
          ? [
              {
                icon: <EditOutline size={24} />,
                id: 'edit-post',
                label: 'Edit Post',
                onSelect: onEdit,
              },
            ]
          : []),
        ...(canDelete
          ? [
              {
                icon: <TrashOutline size={24} />,
                id: 'delete-post',
                label: deleteLabel,
                onSelect: onDelete,
              },
            ]
          : []),
      ]}
    />
  )
}
