'use client'

import { ReactNode } from 'react'
import { QueryProviders } from '@/_app/providers'
import { ToastContainer } from '@/_app/ui/ToastContainer'

export const AppProvider = ({ children }: { children: ReactNode }) => {
  return (
    <QueryProviders>
      <ToastContainer />
      {children}
    </QueryProviders>
  )
}
