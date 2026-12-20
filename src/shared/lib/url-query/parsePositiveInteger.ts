export const parsePositiveInteger = (value: null | string, fallback: number) => {
  if (!value || !/^\d+$/.test(value)) return fallback

  const parsed = Number(value)

  return parsed > 0 ? parsed : fallback
}
