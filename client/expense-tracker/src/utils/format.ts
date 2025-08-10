export const formatCurrency = (value: number, currency = "USD", locale = navigator.language) =>
new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 2 }).format(value);