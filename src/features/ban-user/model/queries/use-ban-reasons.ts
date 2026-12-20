import { useQuery } from '@tanstack/react-query'
import { getBanReasons } from '../../api'
import { banUserKeys } from '../../ban-user-keys'

export const useBanReasons = () =>
  useQuery({
    queryKey: banUserKeys.reasons(),
    queryFn: () => getBanReasons(),
  })
