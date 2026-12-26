import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '../../constants'

export const parsePositiveInteger = (value: null | string, fallback: number) => {
  if (!value || !/^\d+$/.test(value)) return fallback

  const parsed = Number(value)

  return parsed > 0 ? parsed : fallback
}

export const parsePageSize = (value: null | string) => {
  const parsed = parsePositiveInteger(value, DEFAULT_PAGE_SIZE)

  return PAGE_SIZE_OPTIONS.includes(parsed) ? parsed : DEFAULT_PAGE_SIZE
}

export const parseOneOf = <T extends string>(
  values: readonly T[],
  value: null | string
): null | T => {
  return values.find(item => item === value) ?? null
}

export const setQueryParam = (
  params: URLSearchParams,
  key: string,
  value: string,
  defaultValue: string
) => {
  if (value === defaultValue) {
    params.delete(key)
    return
  }

  params.set(key, value)
}
