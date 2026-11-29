import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHeart, FiShield, FiCheckCircle, FiCreditCard, FiCalendar, FiCopy, FiX, FiArrowRight, FiSmartphone, FiExternalLink } from 'react-icons/fi'
import { SiPaypal, SiMercadopago } from 'react-icons/si'
import { useSearchParams } from 'react-router-dom'
import { useCurrency } from '../context/CurrencyContext'

const NEQUI_INFO = {
  accountName: 'Fundación Impulsa Latido',
  number: '300 000 0000',
  keyType: 'Llave Bre-B',
  keyValue: '@impulsalatido',
}

const methods = [
  {
    id: 'nequi',
    name: 'Nequi',
    description: 'Transferencia rápida desde tu celular',
    color: 'bg-[#200020]',
    icon: ({ className }) => (
      <span className={`${className} font-extrabold text-[11px] tracking-tight`}>NQ</span>
    ),
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'Pagos seguros internacionales',
    color: 'bg-[#003087]',
    icon: SiPaypal,
  },
  {
    id: 'mercadopago',
    name: 'Mercado Pago',
    description: 'Paga con tu cuenta o tarjeta',
    color: 'bg-[#009EE3]',
    icon: SiMercadopago,
  },
  {
    id: 'tarjeta',
    name: 'Tarjeta',
    description: 'Crédito o débito, de forma segura',
    color: 'bg-brand-primary',
    icon: FiCreditCard,
  },
]

function CopyField({ label, value }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const t = document.createElement('textarea')
      t.value = value
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      document.body.removeChild(t)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <div className="flex items-center justify-between gap-3 bg-white/70 border border-white rounded-xl px-4 py-3">
      <div className="min-w-0">
        <p className="text-xs text-brand-ink/55 font-semibold uppercase tracking-wide">{label}</p>
        <p className="font-bold text-brand-primary break-all">{value}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-brand-primarySoft text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
      >
        {copied ? <FiCheckCircle /> : <FiCopy />}
        {copied ? 'Copiado' : 'Copiar'}
      </button>
    </div>
  )
}

function PaymentGateway({ open, onClose, amount, format, frequency, method, methodName }) {
  const [step, setStep] = useState('checkout') // checkout | processing | done
  const [card, setCard] = useState({ name: '', number: '', exp: '', cvv: '' })

  useEffect(() => {
    if (open) {
      setStep('checkout')
      setCard({ name: '', number: '', exp: '', cvv: '' })
    }
  }, [open, method])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const process = (e) => {
    e?.preventDefault()
    setStep('processing')
    setTimeout(() => setStep('done'), 1600)
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&color=14213D&data=${encodeURIComponent(
    `Nequi|${NEQUI_INFO.accountName}|${NEQUI_INFO.number}|${NEQUI_INFO.keyValue}|Monto:${format(amount)}`
  )}`

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-brand-primary/30 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 h-full w-full max-w-[560px] z-[100] bg-brand-bg border-l border-white shadow-2xl flex flex-col"
            aria-label="Pasarela de pago"
          >
            <div className="px-5 sm:px-7 py-5 border-b border-brand-primary/10 flex items-center justify-between gap-4 bg-white/60">
              <div>
                <p className="text-xs font-bold text-brand-action uppercase tracking-wider">Pasarela de pago segura</p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-primary">
                  {frequency === 'monthly' ? 'Suscripción mensual' : 'Donación'} · {format(amount)}
                </h3>
              </div>
              <button type="button" onClick={onClose} className="w-10 h-10 rounded-xl bg-white border border-brand-primary/10 text-brand-primary flex items-center justify-center hover:bg-brand-primarySoft" aria-label="Cerrar">
                <FiX size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {step === 'processing' && (
                <div className="py-14 text-center">
                  <div className="w-14 h-14 rounded-full border-4 border-brand-primarySoft border-t-brand-action animate-spin mx-auto mb-5" />
                  <p className="font-bold text-brand-primary text-lg">Procesando tu pago...</p>
                  <p className="text-sm text-brand-ink/65 mt-1">Conexión segura. No cierres esta ventana.</p>
                </div>
              )}

              {step === 'done' && (
                <div className="py-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-5">
                    <FiCheckCircle size={34} />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-brand-primary mb-2">¡Gracias por impulsar un latido!</h4>
                  <p className="text-brand-ink/75 max-w-md mx-auto">
                    {frequency === 'monthly' ? 'Tu suscripción mensual' : 'Tu donación'} de <span className="font-bold text-brand-action">{format(amount)}</span> por {methodName} fue registrada correctamente.
                  </p>
                  <p className="text-xs text-brand-ink/55 mt-4">Esta es una confirmación de demostración. Con una pasarela real recibirás confirmación automática del proveedor.</p>
                  <button type="button" onClick={onClose} className="mt-7 inline-flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-[#0d1628]">
                    Cerrar
                  </button>
                </div>
              )}

              {step === 'checkout' && (
                <div className="space-y-5">
                  <div className="rounded-2xl bg-gradient-to-br from-brand-primary to-[#0d1628] text-white p-5">
                    <p className="text-brand-accent text-xs font-bold uppercase tracking-wider mb-3">Resumen</p>
                    <div className="space-y-2.5 text-sm">
                      <div className="flex justify-between gap-3"><span className="text-white/70">Tipo</span><span className="font-semibold">{frequency === 'monthly' ? 'Mensual' : 'Una vez'}</span></div>
                      <div className="flex justify-between gap-3"><span className="text-white/70">Método</span><span className="font-semibold">{methodName}</span></div>
                      <div className="flex justify-between gap-3"><span className="text-white/70">Fundación</span><span className="font-semibold text-right">Impulsa Latido</span></div>
                      <div className="border-t border-white/15 pt-3 flex justify-between gap-3 items-end">
                        <span className="text-white/70">Total</span>
                        <span className="font-display text-2xl font-bold text-white">{format(amount)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="glass-dark rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-action/10 text-brand-action flex items-center justify-center">
                      <FiShield />
                    </div>
                    <div>
                      <p className="font-bold text-brand-primary text-sm">Pago protegido</p>
                      <p className="text-xs text-brand-ink/65">Integra aquí la pasarela real para procesar pagos en producción.</p>
                    </div>
                  </div>

                  {method === 'nequi' && (
                    <div className="space-y-4">
                      <p className="text-sm text-brand-ink/75">Escanea el QR o usa la llave/número para transferir desde Nequi. Luego confirma tu donación.</p>
                      <div className="bg-white p-3 rounded-2xl border border-brand-primary/10 shadow-sm w-fit mx-auto">
                        <img src={qrUrl} alt="QR de donación Nequi Impulsa Latido" className="w-[180px] h-[180px]" loading="lazy" />
                      </div>
                      <div className="space-y-3">
                        <CopyField label="Cuenta Nequi" value={NEQUI_INFO.number} />
                        <CopyField label={NEQUI_INFO.keyType} value={NEQUI_INFO.keyValue} />
                        <CopyField label="A nombre de" value={NEQUI_INFO.accountName} />
                      </div>
                      <button type="button" onClick={process} className="w-full inline-flex items-center justify-center gap-2 bg-[#200020] text-white px-6 py-4 rounded-xl font-bold hover:opacity-95">
                        <FiSmartphone /> Ya realicé la transferencia
                      </button>
                    </div>
                  )}

                  {method === 'tarjeta' && (
                    <form onSubmit={process} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-brand-primary mb-1.5">Nombre en la tarjeta</label>
                        <input required value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white/70 border border-white focus:border-brand-accent/50 outline-none text-sm" placeholder="Como aparece en la tarjeta" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-brand-primary mb-1.5">Número de tarjeta</label>
                        <input required inputMode="numeric" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d ]/g, '').slice(0, 19) })} className="w-full px-4 py-3 rounded-xl bg-white/70 border border-white focus:border-brand-accent/50 outline-none text-sm" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-brand-primary mb-1.5">Vencimiento</label>
                          <input required value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value.slice(0, 5) })} className="w-full px-4 py-3 rounded-xl bg-white/70 border border-white focus:border-brand-accent/50 outline-none text-sm" placeholder="MM/AA" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-brand-primary mb-1.5">CVV</label>
                          <input required inputMode="numeric" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })} className="w-full px-4 py-3 rounded-xl bg-white/70 border border-white focus:border-brand-accent/50 outline-none text-sm" placeholder="123" />
                        </div>
                      </div>
                      <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-brand-action hover:bg-[#b91f1f] text-white px-6 py-4 rounded-xl font-bold shadow-lg shadow-brand-action/25">
                        <FiCreditCard /> Pagar {format(amount)}
                      </button>
                    </form>
                  )}

                  {(method === 'paypal' || method === 'mercadopago') && (
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-white/70 border border-white p-5">
                        <p className="font-bold text-brand-primary mb-2">Continuar con {methodName}</p>
                        <p className="text-sm text-brand-ink/75 leading-relaxed">
                          Serás redirigido a {methodName} para completar tu {frequency === 'monthly' ? 'suscripción' : 'donación'} de forma segura. Al finalizar, volverás a Impulsa Latido.
                        </p>
                      </div>
                      <button type="button" onClick={process} className={`w-full inline-flex items-center justify-center gap-2 text-white px-6 py-4 rounded-xl font-bold ${method === 'paypal' ? 'bg-[#003087]' : 'bg-[#009EE3]'}`}>
                        Continuar a {methodName} <FiExternalLink />
                      </button>
                    </div>
                  )}

                  <p className="text-[11px] text-brand-ink/55 leading-relaxed">
                    Demo de interfaz. Para cobros reales, conecta un proveedor de pagos (Wompi, Mercado Pago, PayPal, Stripe, etc.) desde tu backend.
                  </p>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default function Donation() {
  const { cfg, format, formatShort } = useCurrency()
  const [searchParams] = useSearchParams()
  const [frequency, setFrequency] = useState('once')
  const [selected, setSelected] = useState(null)
  const [custom, setCustom] = useState('')
  const [method, setMethod] = useState('nequi')
  const [gatewayOpen, setGatewayOpen] = useState(false)

  useEffect(() => {
    const modo = searchParams.get('modo')
    if (modo === 'mensual') setFrequency('monthly')
  }, [searchParams])

  const isMonthly = frequency === 'monthly'
  const minAmount = isMonthly ? (cfg.monthlyMin ?? cfg.min) : cfg.min
  const amounts = isMonthly ? (cfg.monthlyPresets ?? cfg.presets) : cfg.presets
  const activeSelected = selected ?? amounts[1] ?? amounts[0]
  const amount = custom !== '' ? Number(custom) : activeSelected
  const isValidAmount = Number.isFinite(amount) && amount >= minAmount && amount % cfg.step === 0

  useEffect(() => {
    setSelected(null)
    setCustom('')
  }, [frequency, cfg.code])

  const validationMsg = useMemo(() => {
    if (custom === '') return ''
    if (!Number.isFinite(amount) || amount <= 0) return 'Ingresa un monto válido.'
    if (amount < minAmount) return `El monto mínimo ${isMonthly ? 'mensual' : ''} es de ${format(minAmount)}.`.replace('  ', ' ')
    if (amount % cfg.step !== 0) return `El monto debe ser múltiplo de ${formatShort(cfg.step)} ${cfg.code}.`
    return ''
  }, [custom, amount, minAmount, isMonthly, cfg, format, formatShort])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValidAmount) return
    setGatewayOpen(true)
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=10&color=14213D&data=${encodeURIComponent(
    `Nequi|${NEQUI_INFO.accountName}|${NEQUI_INFO.number}|${NEQUI_INFO.keyValue}`
  )}`

  return (
    <section id="donar" className="py-24 relative bg-gradient-to-b from-brand-primarySoft/20 to-brand-bg overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/12 rounded-full blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-block text-brand-action font-bold text-sm tracking-wider uppercase mb-3">
            Pasarela de donación
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-primary">
            Tu generosidad impulsa vidas
          </h2>
          <p className="mt-4 text-brand-ink/75 text-lg">
            {isMonthly ? (
              <>Suscripción mensual desde <span className="font-bold text-brand-action">{format(minAmount)}</span>. Elige el monto y el método de pago.</>
            ) : (
              <>Donación mínima de <span className="font-bold text-brand-action">{format(minAmount)}</span>. Elige el monto, la frecuencia y el método de pago.</>
            )}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <motion.form
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass rounded-[2rem] p-6 sm:p-8 lg:p-10"
          >
            <div className="mb-8">
              <label className="block text-sm font-bold text-brand-primary mb-3">Frecuencia</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'once', label: 'Una vez', icon: FiHeart },
                  { id: 'monthly', label: 'Mensual', icon: FiCalendar },
                ].map((opt) => {
                  const Icon = opt.icon
                  const active = frequency === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFrequency(opt.id)}
                      className={`py-3 px-4 rounded-xl font-bold text-sm transition-all border flex items-center justify-center gap-2 ${
                        active
                          ? 'bg-brand-primary text-white border-brand-primary'
                          : 'bg-white/70 text-brand-ink border-white hover:border-brand-accent/50'
                      }`}
                    >
                      <Icon /> {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-brand-primary mb-3">Elige un monto ({cfg.code})</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {amounts.map((amt) => {
                  const active = custom === '' && activeSelected === amt
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => { setSelected(amt); setCustom('') }}
                      className={`py-3 px-4 rounded-xl font-bold text-sm transition-all border ${
                        active
                          ? 'bg-brand-action text-white border-brand-action shadow-lg shadow-brand-action/25'
                          : 'bg-white/70 text-brand-ink border-white hover:border-brand-accent/50 hover:text-brand-action'
                      }`}
                    >
                      {formatShort(amt)}
                    </button>
                  )
                })}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-ink/40 font-bold text-sm">{cfg.symbol}</span>
                  <input
                    type="number"
                    min={minAmount}
                    step={cfg.step}
                    placeholder="Otro"
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                    className={`w-full py-3 pl-7 pr-3 rounded-xl font-semibold text-sm border outline-none transition-all bg-white/70 text-brand-ink ${
                      custom ? 'border-brand-action ring-2 ring-brand-action/20' : 'border-white hover:border-brand-accent/50'
                    }`}
                  />
                </div>
              </div>
              {validationMsg && (
                <p className="text-sm text-red-600 mt-2 font-medium">{validationMsg}</p>
              )}
              <p className="text-xs text-brand-ink/55 mt-2">Mínimo {isMonthly ? 'mensual ' : ''}{format(minAmount)}. Solo múltiplos de {formatShort(cfg.step)} (ej: {formatShort(minAmount)}, {formatShort(minAmount + cfg.step)}).</p>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-brand-primary mb-3">Método de pago</label>
              <div className="grid sm:grid-cols-2 gap-3">
                {methods.map((m) => {
                  const Icon = m.icon
                  const active = method === m.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                        active
                          ? 'bg-brand-actionSoft/60 border-brand-action ring-2 ring-brand-action/15'
                          : 'bg-white/60 border-white hover:border-brand-accent/40'
                      }`}
                    >
                      <span className={`w-10 h-10 rounded-lg ${m.color} text-white flex items-center justify-center shrink-0`}>
                        <Icon className="text-lg w-5 h-5" />
                      </span>
                      <div>
                        <p className="font-bold text-brand-primary text-sm">{m.name}</p>
                        <p className="text-xs text-brand-ink/65">{m.description}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="submit"
                disabled={!isValidAmount}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-action hover:bg-[#b91f1f] disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-7 py-4 rounded-2xl font-bold shadow-xl shadow-brand-action/25 transition-all hover:-translate-y-0.5 disabled:hover:translate-y-0"
              >
                <FiHeart />
                {frequency === 'monthly' ? 'Suscribirme' : 'Donar'} {format(isValidAmount ? amount : minAmount)}
                <FiArrowRight />
              </button>
              <div className="flex items-center gap-2 text-sm text-brand-ink/65 justify-center">
                <FiShield className="text-brand-primary" />
                <span>Pago seguro</span>
              </div>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="glass-dark rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-2xl font-bold text-brand-primary mb-4">¿Por qué donar?</h3>
              <ul className="space-y-4">
                {[
                  'El 100% de tu donación va dirigida a las causas.',
                  'Recibes reportes de impacto y transparencia.',
                  `Puedes donar desde ${format(cfg.min)} o suscribirte mensualmente desde ${format(cfg.monthlyMin ?? cfg.min)}.`,
                  'Múltiples medios de pago seguros y confiables.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-brand-ink/75">
                    <span className="w-6 h-6 rounded-full bg-brand-accent/15 text-brand-accent flex items-center justify-center shrink-0 mt-0.5">
                      <FiCheckCircle size={14} />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-brand-primary to-[#0d1628] text-white shadow-xl">
              <p className="text-brand-accent text-sm font-semibold uppercase tracking-wider mb-2">Con tu aporte</p>
              <p className="font-display text-3xl font-bold mb-3 text-white">{format(minAmount)}</p>
              <p className="text-white/90 leading-relaxed text-sm">
                Pueden representar un plato de comida, un cuaderno para un niño o parte de un medicamento.
                Lo pequeño, cuando se suma, se vuelve enorme.
              </p>
            </div>

            {frequency === 'monthly' && (
              <div className="glass rounded-3xl p-6 border border-brand-accent/20">
                <div className="flex items-center gap-2 text-brand-primary font-bold mb-2">
                  <FiCalendar className="text-brand-action" /> Suscripción mensual activa
                </div>
                <p className="text-sm text-brand-ink/75">Tu aporte se realizará automáticamente cada mes. Puedes cancelar cuando quieras.</p>
              </div>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass rounded-[2rem] p-6 sm:p-8 lg:p-10"
        >
          <div className="max-w-3xl mb-8">
            <span className="inline-block text-brand-action font-bold text-sm tracking-wider uppercase mb-3">Transferencias</span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-primary mb-3">Donar por transferencia Nequi</h3>
            <p className="text-brand-ink/75 leading-relaxed">
              También puedes donar directamente por transferencia. Usa el número, la llave Bre-B o escanea el QR de la fundación desde tu app Nequi.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3 space-y-4">
              <CopyField label="Cuenta Nequi" value={NEQUI_INFO.number} />
              <CopyField label={NEQUI_INFO.keyType} value={NEQUI_INFO.keyValue} />
              <CopyField label="Nombre" value={NEQUI_INFO.accountName} />
              <div className="bg-brand-primarySoft/50 border border-brand-primary/10 rounded-xl p-4 text-sm text-brand-ink/75">
                <p className="font-semibold text-brand-primary mb-1">Importante</p>
                <p>Después de transferir, puedes escribirnos por nuestros canales para confirmar tu donación y recibir tu soporte.</p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl border border-brand-primary/10 p-5 shadow-sm text-center">
                <p className="font-bold text-brand-primary mb-1">QR de la fundación</p>
                <p className="text-xs text-brand-ink/60 mb-4">Escanéalo desde Nequi para donar</p>
                <img
                  src={qrUrl}
                  alt="QR de donación Nequi - Fundación Impulsa Latido"
                  className="w-full max-w-[240px] mx-auto rounded-xl border border-brand-primary/10"
                  loading="lazy"
                />
                <p className="text-xs text-brand-ink/55 mt-4">Impulsa Latido · Nequi</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <PaymentGateway
        open={gatewayOpen}
        onClose={() => setGatewayOpen(false)}
        amount={isValidAmount ? amount : minAmount}
        format={format}
        frequency={frequency}
        method={method}
        methodName={methods.find((m) => m.id === method)?.name}
      />
    </section>
  )
}