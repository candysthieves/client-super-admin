import { useQuery } from '@tanstack/react-query'
import { providePermissionsKeys } from '../../../permissions-keys'
import { getAllAdmins } from '../../api'

export const useGetAllAdmins = () =>
  useQuery({
    queryKey: providePermissionsKeys.admins(),
    queryFn: () => getAllAdmins(),
  })
