import { createContext, useContext, useState, useMemo } from 'react'

const CURRENCIES = {
  COP: {
    code: 'COP',
    name: 'Peso colombiano',
    symbol: '$',
    locale: 'es-CO',
    min: 100,
    step: 100,
    monthlyMin: 5000,
    presets: [5000, 10000, 20000, 50000, 100000],
    monthlyPresets: [5000, 10000, 20000, 50000, 100000],
    flag: '🇨🇴',
  },
  USD: {
    code: 'USD',
    name: 'Dólar',
    symbol: '$',
    locale: 'en-US',
    min: 1,
    step: 1,
    monthlyMin: 5,
    presets: [5, 10, 20, 50, 100],
    monthlyPresets: [5, 10, 20, 50, 100],
    flag: '🇺🇸',
  },
  EUR: {
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    locale: 'es-ES',
    min: 1,
    step: 1,
    monthlyMin: 5,
    presets: [5, 10, 20, 50, 100],
    monthlyPresets: [5, 10, 20, 50, 100],
    flag: '🇪🇺',
  },
  MXN: {
    code: 'MXN',
    name: 'Peso mexicano',
    symbol: '$',
    locale: 'es-MX',
    min: 100,
    step: 100,
    monthlyMin: 100,
    presets: [100, 200, 500, 1000, 2000],
    monthlyPresets: [100, 200, 500, 1000, 2000],
    flag: '🇲🇽',
  },
}

const CurrencyContext = createContext(null)

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('COP')
  const value = useMemo(() => {
    const cfg = CURRENCIES[currency]
    const format = (n) => {
      const num = Number(n)
      if (!Number.isFinite(num)) return ''
      return `${cfg.symbol}${num.toLocaleString(cfg.locale)} ${cfg.code}`
    }
    const formatShort = (n) => {
      const num = Number(n)
      if (!Number.isFinite(num)) return ''
      return `${cfg.symbol}${num.toLocaleString(cfg.locale)}`
    }
    return { currency, setCurrency, cfg, currencies: CURRENCIES, format, formatShort }
  }, [currency])
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider')
  return ctx
}
