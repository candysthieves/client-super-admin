'use client'

import type { ReactNode } from 'react'
import { ToastContainer } from '@/_app/ui/ToastContainer'
import { QueryProviders } from '../QueryProviders'

export const AppProvider = ({ children }: { children: ReactNode }) => {
  return (
    <QueryProviders>
      <ToastContainer />
      {children}
    </QueryProviders>
  )
}
