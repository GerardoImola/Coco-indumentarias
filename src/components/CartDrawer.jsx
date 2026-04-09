import { useEffect, useMemo, useRef } from 'react'
import { products } from '../data/products'
import { FREE_SHIPPING_MIN } from '../data/productDetail'

const moneyDec = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const CART_INSTALLMENTS = 3

function IconClose() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconChevron({ dir }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      {dir === 'left' ? (
        <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}

function lineKey(l) {
  return `${l.productId}|${l.colorId}|${l.size}`
}

export function CartDrawer({
  open,
  onClose,
  lines,
  onRemoveLine,
  onChangeQty,
  onContinueShopping,
  onOpenProduct,
  onStartCheckout,
}) {
  const scrollRef = useRef(null)

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
    [lines],
  )

  const freeShipProgress = Math.min(100, (subtotal / FREE_SHIPPING_MIN) * 100)
  const hasFreeShip = subtotal >= FREE_SHIPPING_MIN
  const falta = Math.max(0, FREE_SHIPPING_MIN - subtotal)
  const perInstallment = subtotal > 0 ? subtotal / CART_INSTALLMENTS : 0

  const cartIds = useMemo(() => new Set(lines.map((l) => l.productId)), [lines])
  const suggestions = useMemo(() => products.filter((p) => !cartIds.has(p.id)).slice(0, 8), [cartIds])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const scrollSuggest = (dir) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir * 200, behavior: 'smooth' })
  }

  if (!open) return null

  return (
    <div className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
      <button type="button" className="cart-drawer__backdrop" aria-label="Cerrar carrito" onClick={onClose} />
      <div className="cart-drawer__panel">
        <header className="cart-drawer__head">
          <h2 id="cart-drawer-title" className="cart-drawer__title">
            Carrito de compras
          </h2>
          <button type="button" className="cart-drawer__close" onClick={onClose} aria-label="Cerrar">
            <IconClose />
          </button>
        </header>

        <div className="cart-drawer__body">
          {lines.length === 0 ? (
            <p className="cart-drawer__empty">Tu carrito está vacío.</p>
          ) : (
            <ul className="cart-drawer__list">
              {lines.map((l) => (
                <li key={lineKey(l)} className="cart-drawer__item">
                  <div className="cart-drawer__item-media">
                    <img src={l.image} alt="" width={72} height={90} />
                  </div>
                  <div className="cart-drawer__item-main">
                    <div className="cart-drawer__item-top">
                      <p className="cart-drawer__item-name">
                        {l.name}{' '}
                        <span className="cart-drawer__item-attrs">
                          ({l.colorLabel}, {l.size})
                        </span>
                      </p>
                      <button
                        type="button"
                        className="cart-drawer__remove"
                        onClick={() => onRemoveLine(l.productId, l.colorId, l.size)}
                      >
                        Borrar
                      </button>
                    </div>
                    <p className="cart-drawer__item-price">{moneyDec.format(l.price)}</p>
                    <div className="cart-drawer__item-qty">
                      <button
                        type="button"
                        aria-label="Menos"
                        onClick={() => onChangeQty(l.productId, l.colorId, l.size, l.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{l.quantity}</span>
                      <button
                        type="button"
                        aria-label="Más"
                        onClick={() => onChangeQty(l.productId, l.colorId, l.size, l.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {suggestions.length > 0 && (
            <section className="cart-drawer__suggest" aria-label="También te puede interesar">
              <h3 className="cart-drawer__suggest-title">También te puede interesar…</h3>
              <div className="cart-drawer__suggest-wrap">
                <div ref={scrollRef} className="cart-drawer__suggest-scroll">
                  {suggestions.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="cart-drawer__suggest-card"
                      onClick={() => {
                        onOpenProduct?.(p)
                        onClose()
                      }}
                    >
                      <span className="cart-drawer__suggest-img">
                        <img src={p.image} alt="" width={80} height={100} />
                      </span>
                      <span className="cart-drawer__suggest-name">{p.name}</span>
                      <span className="cart-drawer__suggest-price">{moneyDec.format(p.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="cart-drawer__suggest-nav">
                <button type="button" aria-label="Anterior" onClick={() => scrollSuggest(-1)}>
                  <IconChevron dir="left" />
                </button>
                <button type="button" aria-label="Siguiente" onClick={() => scrollSuggest(1)}>
                  <IconChevron dir="right" />
                </button>
              </div>
            </section>
          )}

          <div className="cart-drawer__ship-wrap">
            <div
              className={`cart-drawer__ship-bar${hasFreeShip ? ' cart-drawer__ship-bar--ok' : ''}`}
              role="progressbar"
              aria-valuenow={Math.round(freeShipProgress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span className="cart-drawer__ship-fill" style={{ width: `${freeShipProgress}%` }} />
            </div>
            {hasFreeShip ? (
              <p className="cart-drawer__ship-msg cart-drawer__ship-msg--ok">
                <span>¡Genial! Tenés envío gratis</span>
                <span className="cart-drawer__ship-check" aria-hidden>
                  <IconCheck />
                </span>
              </p>
            ) : (
              <p className="cart-drawer__ship-msg">
                Envío gratis superando los {moneyDec.format(FREE_SHIPPING_MIN)}
                {falta > 0 && subtotal > 0 && (
                  <span className="cart-drawer__ship-gap"> (te faltan {moneyDec.format(falta)})</span>
                )}
              </p>
            )}
          </div>

          <div className="cart-drawer__summary">
            <p className="cart-drawer__subtotal">
              <span>Subtotal (sin envío) :</span>
              <span>{moneyDec.format(subtotal)}</span>
            </p>
            <p className="cart-drawer__total-row">
              <span>Total:</span>
              <strong>{moneyDec.format(subtotal)}</strong>
            </p>
            {subtotal > 0 && (
              <p className="cart-drawer__installments">
                O hasta {CART_INSTALLMENTS} x {moneyDec.format(perInstallment)} sin interés
              </p>
            )}
          </div>
        </div>

        <footer className="cart-drawer__foot">
          {lines.length > 0 ? (
            <button
              type="button"
              className="cart-drawer__checkout"
              onClick={() => {
                onStartCheckout?.()
                onClose()
              }}
            >
              Iniciar compra
            </button>
          ) : (
            <button type="button" className="cart-drawer__checkout cart-drawer__checkout--disabled" disabled>
              Iniciar compra
            </button>
          )}
          <button type="button" className="cart-drawer__more" onClick={onContinueShopping}>
            Ver más productos
          </button>
        </footer>
      </div>
    </div>
  )
}
