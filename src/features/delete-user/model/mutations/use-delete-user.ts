// import { useApolloClient } from "@apollo/client/react";
import { useMutation } from '@tanstack/react-query'
// import { GET_ALL_USERS } from '@/entities/user/api'
import { ToastError, ToastSuccess } from '@/shared/ui'
import { deleteUser } from '../../api'

export const useDeleteUser = () => {
  // const apolloClient = useApolloClient() ToDO: add when Apollo client will be installed
  return useMutation({
    mutationFn: deleteUser,

    meta: {
      skipGlobalError: true,
    },

    onSuccess: async () => {
      // await apolloClient.refetchQueries({ ToDO: add when Apollo client will be installed
      //   include: [GET_ALL_USERS],
      // })

      ToastSuccess({
        title: 'User deleted',
        message: 'The user has been deleted successfully.',
      })
    },

    onError: () => {
      ToastError({
        title: 'Delete failed',
        messages: 'Failed to delete user. Please try again.',
      })
    },
  })
}
