import { LayersOutline } from '@candy.thieves/ui-kit-lumos'
import { GetActionItemsProps } from '@/widgets/admins-table/model/types'

export const getAdminActionItems = ({
  admin,
  showPermissionsControlAction,
}: GetActionItemsProps) => [
  {
    id: 'manage-permissions',
    icon: <LayersOutline size={18} />,
    label: 'Manage Permissions',
    onSelect: () => showPermissionsControlAction(admin),
  },
]
