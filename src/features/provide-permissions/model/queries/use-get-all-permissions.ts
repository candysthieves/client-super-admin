import { useQuery } from '@tanstack/react-query'
import { providePermissionsKeys } from '../../../permissions-keys'
import { getAllPermissions } from '../../api'

export const useGetAllPermissions = () =>
  useQuery({
    queryKey: providePermissionsKeys.permissions(),
    queryFn: () => getAllPermissions(),
  })
