import type { z } from 'zod'
import { request } from '@/shared/api'
import { validateResponse } from '@/shared/api/base/validateResponse'

export const requestValidated = async <S extends z.ZodTypeAny>(
  url: string,
  schema: S,
  init?: RequestInit
): Promise<z.infer<S>> => validateResponse(url, schema, await request<unknown>(url, init))
