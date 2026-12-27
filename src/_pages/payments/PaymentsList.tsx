'use client'

import { Suspense } from 'react'
import { PaymentsTable, PaymentsTableSkeleton } from '@/widgets/payments-table'

export function PaymentsList() {
  return (
    <Suspense fallback={<PaymentsTableSkeleton />}>
      <PaymentsTable />
    </Suspense>
  )
}
