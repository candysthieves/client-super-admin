import { useQuery } from '@tanstack/react-query'
import { providePermissionsKeys } from '../../../permissions-keys'
import { getAllPermissions } from '../../api'

export const useGetAllPermissions = (enabled = false) =>
  useQuery({
    queryKey: providePermissionsKeys.permissions(),
    queryFn: () => getAllPermissions(),
    enabled,
  })
