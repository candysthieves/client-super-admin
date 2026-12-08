import { ReactNode } from 'react'
import { ProtectedShell } from '@/_app/layouts'

export default function ProtectedLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return <ProtectedShell>{children}</ProtectedShell>
}
