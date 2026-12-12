// import { useQuery } from '@apollo/client/react'
// import { GET_USER } from '../../../api/graphql/queries'
//
// export const useUserQuery = (id: number) => {
//   return useQuery(GET_USER, {
//     variables: { id },
//   })
// }

import { useSuspenseQuery } from '@apollo/client/react'
import { GET_USER } from '../../../api/graphql/queries'

export const useUserQuery = (id: number) => {
  return useSuspenseQuery(GET_USER, {
    variables: { id },
  })
}
