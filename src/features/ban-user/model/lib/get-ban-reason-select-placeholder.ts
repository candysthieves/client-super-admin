type PlaceholderParams = {
  isPending?: boolean
  isError?: boolean
  isEmpty?: boolean
}

export const getBanReasonSelectPlaceholder = ({
  isPending = false,
  isError = false,
  isEmpty = false,
}: PlaceholderParams) => {
  if (isPending) return 'Loading reasons...'
  if (isError) return 'Failed to load reasons'
  if (isEmpty) return 'No reasons available'
  return 'Reason for ban'
}
