const CURRENCY_LOCALE = 'en-US'
const DEFAULT_MINOR_UNIT_DIGITS = 2

const getCurrencyFormatter = (currency: string) => {
  return new Intl.NumberFormat(CURRENCY_LOCALE, {
    style: 'currency',
    currency,
  })
}

const getMinorUnitDigits = (currency: string) => {
  try {
    return (
      getCurrencyFormatter(currency).resolvedOptions().maximumFractionDigits ??
      DEFAULT_MINOR_UNIT_DIGITS
    )
  } catch {
    return DEFAULT_MINOR_UNIT_DIGITS
  }
}

export const formatAmount = (price: number, currency: string) => {
  const normalizedCurrency = currency.toUpperCase()
  const minorUnitDigits = getMinorUnitDigits(normalizedCurrency)
  const amount = price / 10 ** minorUnitDigits

  try {
    return getCurrencyFormatter(normalizedCurrency).format(amount)
  } catch {
    return `${new Intl.NumberFormat(CURRENCY_LOCALE, {
      minimumFractionDigits: minorUnitDigits,
      maximumFractionDigits: minorUnitDigits,
    }).format(amount)} ${normalizedCurrency}`
  }
}
