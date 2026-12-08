export type Currency = "MXN" | "USD" | "EUR" | "CAD"

export const currencyConfig = {
  base: "MXN" as const,
  available: ["MXN", "USD", "EUR", "CAD"] as const,
  // Tipo de cambio del 8 de diciembre de 2026 (1 USD ≈ 19.82 MXN, 1 EUR ≈ 21.54 MXN, 1 CAD ≈ 13.92 MXN).
  exchangeRates: {
    MXN: 1,
    USD: 0.0505,
    EUR: 0.0465,
    CAD: 0.0719,
  },
  symbols: {
    MXN: "$",
    USD: "$",
    EUR: "€",
    CAD: "$",
  },
  names: {
    MXN: "Peso mexicano",
    USD: "Dólar EE.UU.",
    EUR: "Euro",
    CAD: "Dólar canadiense",
  },
} as const
