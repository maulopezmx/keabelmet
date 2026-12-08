"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { type Currency, currencyConfig } from "@/config/currency"
import { formatPrice } from "@/lib/currency"

type Rates = Record<Currency, number>

type CurrencyContextType = {
  currency: Currency
  setCurrency: (c: Currency) => void
  /** Tipos de cambio al día (se actualizan cada 7 días en /api/fx; si no llegan, los de config). */
  rates: Rates
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: currencyConfig.base,
  setCurrency: () => {},
  rates: currencyConfig.exchangeRates,
})

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(currencyConfig.base)
  const [rates, setRates] = useState<Rates>(currencyConfig.exchangeRates)

  // Solo hace falta el tipo de cambio cuando se ve otra moneda que no sea MXN.
  useEffect(() => {
    if (currency === currencyConfig.base) return
    let alive = true
    fetch("/api/fx")
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { rates?: Rates } | null) => {
        if (alive && j?.rates && currencyConfig.available.every((c) => typeof j.rates![c] === "number" && j.rates![c] > 0)) setRates(j.rates)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [currency])

  useEffect(() => {
    // Algunos navegadores in-app (Instagram/Facebook) bloquean localStorage y
    // lanzan excepción al leerlo; sin este try/catch el error en el efecto
    // desmontaría todo el árbol de React y el header quedaría "congelado".
    try {
      const saved = localStorage.getItem("currency") as Currency | null
      if (saved && currencyConfig.available.includes(saved)) {
        setCurrencyState(saved)
      }
    } catch {
      // storage no disponible: usamos la moneda base.
    }
  }, [])

  function setCurrency(c: Currency) {
    setCurrencyState(c)
    try {
      localStorage.setItem("currency", c)
    } catch {
      // storage no disponible: la preferencia queda solo en memoria.
    }
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rates }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}

export function Price({ amount }: { amount: number }) {
  const { currency, rates } = useCurrency()
  return <>{formatPrice(amount, currency, rates)}</>
}
