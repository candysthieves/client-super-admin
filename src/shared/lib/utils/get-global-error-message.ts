// import { ApiError } from '@/shared/api'
// import { ResponseValidationError } from '@/shared/api/base/responseValidationError'
// import { ToastError } from '@/shared/ui'
//
// export function showGlobalError(error: unknown) {
//   // 1. Контракт с бэкендом нарушен — это баг интеграции, не ошибка пользователя
//   if (error instanceof ResponseValidationError) {
//     console.error('[ResponseValidationError]', error.url, error.issues)
//     // Sentry.captureException(error, { extra: { url: error.url, issues: error.issues } })
//     ToastError({ messages: 'Received unexpected data from server' })
//     return
//   }
//
//   // 2. HTTP-ошибка
//   if (error instanceof ApiError) {
//     // 401/498 разлогинивают юзера внутри request() — тост тут не нужен
//     if (error.status === 401 || error.status === 498) return
//
//     // 404 — «не найдено»
//     if (error.status === 404) {
//       ToastError({ messages: 'Not found' })
//       return
//     }
//
//     // 5xx — «попробуйте позже»
//     if (error.status >= 500) {
//       ToastError({ messages: 'Server error. Please try again later.' })
//       return
//     }
//
//     ToastError({ messages: 'Request failed. Please try again.' })
//     return
//   }
//
//   // 3. Сеть, abort, неизвестное
//   ToastError({ messages: 'Something went wrong' })
// }

import { ApiError } from '@/shared/api'
import { ResponseValidationError } from '@/shared/api/base/responseValidationError'

export type GlobalErrorMessage = {
  title?: string
  message: string
}

export function getGlobalErrorMessage(error: unknown): GlobalErrorMessage | null {
  // 1. Контракт с бэкендом нарушен — это баг интеграции, не ошибка пользователя
  if (error instanceof ResponseValidationError) {
    console.error('[ResponseValidationError]', error.url, error.issues)

    return {
      message: 'Received unexpected data from server',
    }
  }

  // 2. HTTP-ошибка
  if (error instanceof ApiError) {
    // Авторизация обрабатывается внутри request() 401/498 разлогинивают юзера внутри request() — тост тут не нужен
    if (error.status === 401 || error.status === 498) {
      return null
    }

    // 404 — «не найдено»
    if (error.status === 404) {
      return { message: 'Not found' }
    }

    // 5xx — «попробуйте позже»
    if (error.status >= 500) {
      return {
        message: 'Server error. Please try again later.',
      }
    }

    return {
      message: 'Request failed. Please try again.',
    }
  }

  // 3. Сеть, abort, неизвестное
  return {
    message: 'Something went wrong',
  }
}
