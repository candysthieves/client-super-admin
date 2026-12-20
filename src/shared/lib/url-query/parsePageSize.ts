import { parsePositiveInteger } from './parsePositiveInteger'

export const parsePageSize = (
  value: null | string,
  options: readonly number[],
  fallback: number
) => {
  const parsed = parsePositiveInteger(value, fallback)

  return options.includes(parsed) ? parsed : fallback
}
