import type { ReadonlyURLSearchParams } from 'next/navigation'
import { SortDirection } from '@/shared/types'
import type { SortState } from '../sort'
import { parseOneOf } from './parseOneOf'

const SORT_DIRECTION_VALUES: readonly SortDirection[] = Object.values(SortDirection)

type ParseSortStateOptions<TField extends string> = {
  directionKey: string
  fieldKey: string
  values: readonly TField[]
}

export const parseSortState = <TField extends string>(
  searchParams: ReadonlyURLSearchParams,
  { directionKey, fieldKey, values }: ParseSortStateOptions<TField>
): SortState<TField> => {
  const field = parseOneOf(values, searchParams.get(fieldKey))

  if (!field) return null

  const direction =
    parseOneOf(SORT_DIRECTION_VALUES, searchParams.get(directionKey)) ?? SortDirection.Asc

  return { field, direction }
}
