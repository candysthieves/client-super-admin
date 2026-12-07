'use client'

import { getGlobalErrorMessage } from '../../api'
import { ToastError } from '../../ui'

export function showGlobalError(error: unknown) {
  const result = getGlobalErrorMessage(error)

  if (!result) return

  ToastError({
    title: result.title,
    messages: result.message,
  })
}
