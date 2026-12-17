import { useQuery } from '@tanstack/react-query'
import { AdminPersonStatus } from '@/shared/types'
import { providePermissionsKeys } from '../../../permissions-keys'
import { getAllAdmins } from '../../api'

export const useGetAllAdmins = (status?: AdminPersonStatus) =>
  useQuery({
    queryKey: providePermissionsKeys.admins(status),
    queryFn: () => getAllAdmins({ status }),
  })
