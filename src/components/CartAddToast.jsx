import { useEffect } from 'react'

const moneyDec = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const AUTO_DISMISS_MS = 4200

function IconClose() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

/**
 * @param {{ payload: null | { image: string, name: string, colorLabel: string, size: string, quantity: number, unitPrice: number }, onDismiss: () => void }} props
 */
export function CartAddToast({ payload, onDismiss }) {
  useEffect(() => {
    if (!payload) return undefined
    const t = window.setTimeout(onDismiss, AUTO_DISMISS_MS)
    return () => window.clearTimeout(t)
  }, [payload, onDismiss])

  if (!payload) return null

  return (
    <div className="cart-add-toast" role="status" aria-live="polite">
      <button type="button" className="cart-add-toast__close" onClick={onDismiss} aria-label="Cerrar aviso">
        <IconClose />
      </button>
      <div className="cart-add-toast__inner">
        <div className="cart-add-toast__thumb-wrap">
          <img src={payload.image} alt="" className="cart-add-toast__thumb" width={56} height={70} />
        </div>
        <div className="cart-add-toast__body">
          <p className="cart-add-toast__name">
            {payload.name}{' '}
            <span className="cart-add-toast__attrs">
              ({payload.colorLabel}, {payload.size})
            </span>
          </p>
          <p className="cart-add-toast__qty-price">
            {payload.quantity} × {moneyDec.format(payload.unitPrice)}
          </p>
          <p className="cart-add-toast__success">¡Agregado al carrito!</p>
        </div>
      </div>
    </div>
  )
}
