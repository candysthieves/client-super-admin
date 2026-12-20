import type { SortState } from '../sort'

export const setSortQueryParams = <TField extends string>(
  params: URLSearchParams,
  sort: SortState<TField>,
  { fieldKey, directionKey }: { directionKey: string; fieldKey: string }
) => {
  if (!sort) {
    params.delete(fieldKey)
    params.delete(directionKey)
    return
  }

  params.set(fieldKey, sort.field)
  params.set(directionKey, sort.direction)
}
