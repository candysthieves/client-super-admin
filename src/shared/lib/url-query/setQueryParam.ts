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
