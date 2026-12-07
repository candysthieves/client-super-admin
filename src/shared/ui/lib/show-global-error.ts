'use client'

import { getGlobalErrorMessage } from '@/shared/lib/utils'
import { ToastError } from '@/shared/ui'

export function showGlobalError(error: unknown) {
  const result = getGlobalErrorMessage(error)

  if (!result) return

  ToastError({
    title: result.title,
    messages: result.message,
  })
}
