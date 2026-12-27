export const parseOneOf = <T extends string>(
  values: readonly T[],
  value: null | string
): null | T => {
  return values.find(item => item === value) ?? null
}
