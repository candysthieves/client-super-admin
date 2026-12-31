import { SortDirection } from '@/shared/types'

export type SortState<TField extends string> = null | {
  field: TField
  direction: SortDirection
}

export const getNextSortState = <TField extends string>(
  current: SortState<TField>,
  field: TField
): SortState<TField> => {
  if (current?.field !== field) {
    return { field, direction: SortDirection.Asc }
  }

  return current.direction === SortDirection.Asc ? { field, direction: SortDirection.Desc } : null
}
