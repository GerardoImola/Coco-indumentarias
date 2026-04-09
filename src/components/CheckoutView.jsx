import { useMemo, useRef, useState } from 'react'
import { bankTransferDetails } from '../data/bankTransfer'
import { WHATSAPP_PHONE } from '../data/productDetail'

const moneyDec = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function IconCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconTruck() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M1 3h11v11H1V3zm11 8h4l3 3v2h-7M5 18a2 2 0 104 0 2 2 0 00-4 0zm10 0a2 2 0 104 0 2 2 0 00-4 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconCard() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function CheckoutView({ lines, onExit, onExitAfterSuccess }) {
  const linesSnapshot = useRef(lines)
  const [phase, setPhase] = useState('delivery')
  const [email, setEmail] = useState('')
  const [newsletter, setNewsletter] = useState(false)
  const [postalCode, setPostalCode] = useState('')
  const [couponOpen, setCouponOpen] = useState(false)
  const [couponInput, setCouponInput] = useState('')
  const [couponApplied, setCouponApplied] = useState(null)
  const [couponError, setCouponError] = useState(null)

  const [payMethod, setPayMethod] = useState('card')
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')

  const subtotalBruto = useMemo(() => lines.reduce((s, l) => s + l.price * l.quantity, 0), [lines])

  const discountAmount = useMemo(() => {
    if (!couponApplied) return 0
    return Math.round((subtotalBruto * couponApplied.discountPercent) / 100)
  }, [couponApplied, subtotalBruto])

  const subtotal = subtotalBruto - discountAmount
  const total = subtotal

  const applyCoupon = () => {
    const c = couponInput.trim().toUpperCase()
    if (!c) {
      setCouponError('Ingresá un código.')
      return
    }
    if (c === 'COCO10' || c === 'DEMO') {
      setCouponApplied({ code: c, discountPercent: 10 })
      setCouponError(null)
      setCouponOpen(false)
      return
    }
    setCouponError('El cupón no es válido.')
  }

  const handleDeliveryContinue = (e) => {
    e.preventDefault()
    if (!e.currentTarget.reportValidity()) return
    setPhase('payment')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePaymentSubmit = (e) => {
    e.preventDefault()
    if (payMethod === 'card') {
      if (!e.currentTarget.reportValidity()) return
    }
    linesSnapshot.current = lines
    setPhase('success')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const waOrderText = useMemo(() => {
    const snap = phase === 'success' ? linesSnapshot.current : lines
    const items = snap.map(
      (l) => `· ${l.name} (${l.colorLabel}, ${l.size}) ×${l.quantity} — ${moneyDec.format(l.price * l.quantity)}`,
    )
    const body = `${items.join('\n')}\nTotal: ${moneyDec.format(total)}`
    if (phase === 'success') {
      return `Pedido Coco Indumentarias\nEmail: ${email}\nCP: ${postalCode}\nPago: ${payMethod === 'card' ? 'Tarjeta' : 'Transferencia'}\n\n${body}`
    }
    return `Pedido Coco Indumentarias\n${body}`
  }, [lines, total, phase, email, postalCode, payMethod])

  const waHref = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waOrderText)}`

  if (lines.length === 0) {
    return (
      <div className="checkout checkout--empty">
        <div className="checkout__empty-inner">
          <p className="checkout__empty-title">Tu carrito está vacío</p>
          <p className="checkout__empty-text">Agregá productos para continuar con la compra.</p>
          <button type="button" className="checkout__btn-primary" onClick={onExit}>
            Volver a la tienda
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout">
      <div className="checkout__inner">
        {phase !== 'success' && (
          <button type="button" className="checkout__back-shop" onClick={onExit}>
            ← Seguir comprando
          </button>
        )}
        <nav className="checkout__stepper" aria-label="Pasos de compra">
          <div className={`checkout__step checkout__step--done`}>
            <span className="checkout__step-icon" aria-hidden>
              <IconCheck />
            </span>
            <span className="checkout__step-label">Carrito</span>
          </div>
          <span className="checkout__step-line checkout__step-line--done" aria-hidden />
          <div
            className={`checkout__step${phase === 'delivery' ? ' checkout__step--current' : ''}${phase !== 'delivery' ? ' checkout__step--done' : ''}`}
          >
            <span className="checkout__step-icon" aria-hidden>
              {phase === 'delivery' ? <IconTruck /> : <IconCheck />}
            </span>
            <span className="checkout__step-label">Entrega</span>
          </div>
          <span
            className={`checkout__step-line${phase !== 'delivery' ? ' checkout__step-line--done' : ''}`}
            aria-hidden
          />
          <div
            className={`checkout__step${phase === 'payment' ? ' checkout__step--current' : ''}${phase === 'success' ? ' checkout__step--done' : ''}`}
          >
            <span className="checkout__step-icon" aria-hidden>
              {phase === 'success' ? <IconCheck /> : <IconCard />}
            </span>
            <span className="checkout__step-label">Pago</span>
          </div>
        </nav>

        {phase === 'success' ? (
          <div className="checkout__success">
            <h1 className="checkout__success-title">¡Gracias por tu compra!</h1>
            <p className="checkout__success-text">
              Registramos tu pedido por <strong>{moneyDec.format(total)}</strong>. Te vamos a contactar por e-mail a{' '}
              <strong>{email}</strong> para coordinar el envío al CP <strong>{postalCode}</strong>.
            </p>
            <p className="checkout__success-note">
              También podés enviar el detalle por WhatsApp para agilizar la confirmación.
            </p>
            <div className="checkout__success-actions">
              <a className="checkout__btn-primary checkout__btn-wa" href={waHref} target="_blank" rel="noreferrer">
                Enviar pedido por WhatsApp
              </a>
              <button
                type="button"
                className="checkout__btn-ghost"
                onClick={() => onExitAfterSuccess?.() ?? onExit?.()}
              >
                Volver a la tienda
              </button>
            </div>
          </div>
        ) : (
          <div className="checkout__grid">
            <div className="checkout__main">
              {phase === 'delivery' && (
                <form className="checkout__form" onSubmit={handleDeliveryContinue}>
                  <fieldset className="checkout__fieldset">
                    <legend className="checkout__legend">Datos de contacto</legend>
                    <label className="checkout__label" htmlFor="checkout-email">
                      E-mail
                    </label>
                    <input
                      id="checkout-email"
                      className="checkout__input"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@ejemplo.com"
                      required
                      name="email"
                    />
                    <label className="checkout__check">
                      <input type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} />
                      <span>Quiero recibir ofertas y novedades por e-mail</span>
                    </label>
                  </fieldset>

                  <fieldset className="checkout__fieldset">
                    <legend className="checkout__legend">Entrega</legend>
                    <div className="checkout__cp-row">
                      <div className="checkout__cp-field">
                        <label className="checkout__label" htmlFor="checkout-cp">
                          Código postal
                        </label>
                        <input
                          id="checkout-cp"
                          className="checkout__input"
                          inputMode="numeric"
                          name="cp"
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
                          placeholder="Ej. 1425"
                          required
                          pattern="[0-9]{4,8}"
                          title="Ingresá un código postal de 4 a 8 dígitos"
                        />
                      </div>
                      <a
                        href="https://www.correoargentino.com.ar/formularios/cpa"
                        className="checkout__cp-help"
                        target="_blank"
                        rel="noreferrer"
                      >
                        No sé mi CP
                      </a>
                    </div>
                  </fieldset>

                  <button type="submit" className="checkout__btn-primary checkout__btn-block">
                    Continuar
                  </button>
                </form>
              )}

              {phase === 'payment' && (
                <form className="checkout__form" onSubmit={handlePaymentSubmit}>
                  <button type="button" className="checkout__back" onClick={() => setPhase('delivery')}>
                    ← Volver a entrega
                  </button>
                  <fieldset className="checkout__fieldset">
                    <legend className="checkout__legend">Pago</legend>
                    <div className="checkout__pay-options">
                      <label className="checkout__pay-option">
                        <input
                          type="radio"
                          name="pay"
                          checked={payMethod === 'card'}
                          onChange={() => setPayMethod('card')}
                        />
                        <span>Tarjeta de crédito o débito</span>
                      </label>
                      <label className="checkout__pay-option">
                        <input
                          type="radio"
                          name="pay"
                          checked={payMethod === 'transfer'}
                          onChange={() => setPayMethod('transfer')}
                        />
                        <span>Transferencia bancaria</span>
                      </label>
                    </div>

                    {payMethod === 'card' ? (
                      <div className="checkout__card-fields">
                        <label className="checkout__label" htmlFor="checkout-card-num">
                          Número de tarjeta
                        </label>
                        <input
                          id="checkout-card-num"
                          className="checkout__input"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          placeholder="0000 0000 0000 0000"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          required={payMethod === 'card'}
                          minLength={13}
                          name="ccnumber"
                        />
                        <label className="checkout__label" htmlFor="checkout-card-name">
                          Titular
                        </label>
                        <input
                          id="checkout-card-name"
                          className="checkout__input"
                          autoComplete="cc-name"
                          placeholder="Como figura en la tarjeta"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          required={payMethod === 'card'}
                          minLength={3}
                          name="ccname"
                        />
                        <div className="checkout__card-row">
                          <div>
                            <label className="checkout__label" htmlFor="checkout-card-exp">
                              Vencimiento
                            </label>
                            <input
                              id="checkout-card-exp"
                              className="checkout__input"
                              autoComplete="cc-exp"
                              placeholder="MM/AA"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              required={payMethod === 'card'}
                              pattern="\d{2}/\d{2}"
                              title="MM/AA"
                              name="ccexp"
                            />
                          </div>
                          <div>
                            <label className="checkout__label" htmlFor="checkout-card-cvv">
                              Código de seguridad
                            </label>
                            <input
                              id="checkout-card-cvv"
                              className="checkout__input"
                              inputMode="numeric"
                              autoComplete="cc-csc"
                              placeholder="CVV"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                              required={payMethod === 'card'}
                              minLength={3}
                              maxLength={4}
                              name="cvv"
                            />
                          </div>
                        </div>
                        <p className="checkout__demo-hint">
                          Demo: no se procesa un pago real. En producción integrá tu pasarela (Mercado Pago, etc.).
                        </p>
                      </div>
                    ) : (
                      <div className="checkout__transfer-box">
                        <p className="checkout__transfer-intro">
                          Transferí el importe del pedido a la siguiente cuenta y envianos el comprobante por WhatsApp.
                        </p>
                        <dl className="checkout__transfer-details">
                          <div className="checkout__transfer-row">
                            <dt>{bankTransferDetails.recipientLabel}</dt>
                            <dd>{bankTransferDetails.recipientName}</dd>
                          </div>
                          <div className="checkout__transfer-row">
                            <dt>CUIT</dt>
                            <dd>{bankTransferDetails.cuit}</dd>
                          </div>
                          <div className="checkout__transfer-row">
                            <dt>CBU</dt>
                            <dd>
                              <span className="checkout__transfer-cbu">{bankTransferDetails.cbu}</span>
                            </dd>
                          </div>
                          <div className="checkout__transfer-row">
                            <dt>{bankTransferDetails.accountLabel}</dt>
                            <dd>
                              <strong>{bankTransferDetails.bankName}</strong>
                            </dd>
                          </div>
                        </dl>
                      </div>
                    )}
                  </fieldset>

                  <button type="submit" className="checkout__btn-primary checkout__btn-block">
                    {payMethod === 'transfer' ? 'Confirmar pedido' : 'Confirmar pago'}
                  </button>
                </form>
              )}
            </div>

            <aside className="checkout__aside" aria-label="Resumen del pedido">
              <h2 className="checkout__aside-title">Tu pedido</h2>
              <ul className="checkout__lines">
                {lines.map((l) => (
                  <li key={`${l.productId}|${l.colorId}|${l.size}`} className="checkout__line">
                    <img src={l.image} alt="" className="checkout__line-img" width={56} height={70} />
                    <div className="checkout__line-body">
                      <p className="checkout__line-name">
                        {l.name}{' '}
                        <span className="checkout__line-meta">
                          ({l.colorLabel}, {l.size}) × {l.quantity}
                        </span>
                      </p>
                      <p className="checkout__line-price">{moneyDec.format(l.price * l.quantity)}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="checkout__aside-totals">
                <p className="checkout__row">
                  <span>Subtotal (sin envío)</span>
                  <span>{moneyDec.format(subtotalBruto)}</span>
                </p>
                {discountAmount > 0 && (
                  <p className="checkout__row checkout__row--discount">
                    <span>Descuento ({couponApplied?.code})</span>
                    <span>−{moneyDec.format(discountAmount)}</span>
                  </p>
                )}
                <p className="checkout__row checkout__row--total">
                  <span>Total</span>
                  <strong>{moneyDec.format(total)}</strong>
                </p>
              </div>
              {phase !== 'success' && (
                <div className="checkout__coupon">
                  {couponOpen ? (
                    <div className="checkout__coupon-fields">
                      <div className="checkout__coupon-form">
                        <input
                          className="checkout__input"
                          placeholder="Código"
                          value={couponInput}
                          onChange={(e) => {
                            setCouponInput(e.target.value)
                            setCouponError(null)
                          }}
                          aria-invalid={Boolean(couponError)}
                          aria-describedby={couponError ? 'checkout-coupon-error' : undefined}
                        />
                        <button type="button" className="checkout__btn-secondary" onClick={applyCoupon}>
                          Aplicar
                        </button>
                      </div>
                      {couponError && (
                        <p id="checkout-coupon-error" className="checkout__coupon-error" role="alert">
                          {couponError}
                        </p>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="checkout__coupon-link"
                      onClick={() => {
                        setCouponOpen(true)
                        setCouponError(null)
                      }}
                    >
                      Agregar cupón de descuento
                    </button>
                  )}
                </div>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
