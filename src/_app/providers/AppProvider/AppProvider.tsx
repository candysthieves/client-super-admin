'use client'

import type { ReactNode } from 'react'
import { ToastContainer } from '@/_app/ui/ToastContainer'
import { ApolloProvider } from '../ApolloProvider'
import { QueryProviders } from '../QueryProviders'

export const AppProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ApolloProvider>
      <QueryProviders>
        <ToastContainer />
        {children}
      </QueryProviders>
    </ApolloProvider>
  )
}
