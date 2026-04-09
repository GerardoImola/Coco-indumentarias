import { useEffect, useMemo, useState } from 'react'
import {
  FREE_SHIPPING_MIN,
  WHATSAPP_PHONE,
  enrichProduct,
  priceWithoutTax,
} from '../data/productDetail'

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

const moneyDec = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function IconChevronLeft() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M15 6l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconChevronRight() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconClose() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconChevronAccordion({ open }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
    >
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ProductDetailModal({ product, onClose, onAddToCart }) {
  const detail = useMemo(() => enrichProduct(product), [product])
  const [imgIndex, setImgIndex] = useState(0)
  const [colorId, setColorId] = useState(null)
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [openAcc, setOpenAcc] = useState(null)

  useEffect(() => {
    if (!detail) return
    setImgIndex(0)
    setColorId(detail.colors[0]?.id ?? null)
    setSize(detail.sizes[0] ?? null)
    setQty(1)
    setOpenAcc(null)
  }, [detail])

  useEffect(() => {
    setImgIndex(0)
  }, [colorId])

  useEffect(() => {
    if (!product) return undefined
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
  }, [product, onClose])

  if (!detail) return null

  const effectiveColorId = colorId ?? detail.colors[0]?.id ?? null
  const activeColor = detail.colors.find((c) => c.id === effectiveColorId)
  const galleryImages =
    activeColor?.images?.length > 0 ? activeColor.images : detail.images
  const perInstallment = Math.round(detail.price / detail.installments)
  const noTax = priceWithoutTax(detail.price)
  const needsMoreForFreeShip = Math.max(0, FREE_SHIPPING_MIN - detail.price)
  const waHref = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    `Hola Coco Indumentarias, consulto por: ${detail.name}`,
  )}`

  const prevImg = () => setImgIndex((i) => (i <= 0 ? galleryImages.length - 1 : i - 1))
  const nextImg = () => setImgIndex((i) => (i >= galleryImages.length - 1 ? 0 : i + 1))

  const decQty = () => setQty((q) => Math.max(1, q - 1))
  const incQty = () => setQty((q) => Math.min(detail.stock, q + 1))

  const handleAddToCart = () => {
    if (!onAddToCart || !size) return
    const color = detail.colors.find((c) => c.id === effectiveColorId)
    onAddToCart({
      productId: detail.id,
      name: detail.name,
      image: galleryImages[0],
      price: detail.price,
      size,
      colorId: effectiveColorId ?? 'u',
      colorLabel: color?.label ?? 'Único',
      quantity: qty,
      sku: detail.sku,
      stock: detail.stock,
    })
  }

  const toggleAcc = (id) => setOpenAcc((o) => (o === id ? null : id))

  return (
    <div
      className="product-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <button type="button" className="product-modal__backdrop" aria-label="Cerrar" onClick={onClose} />
      <div className="product-modal__panel">
        <header className="product-modal__top">
          <span className="product-modal__top-spacer" aria-hidden />
          <a href="#" className="product-modal__brand" onClick={(e) => e.preventDefault()}>
            <img src="/logo-coco.png" alt="Coco Indumentarias" width={120} height={120} decoding="async" />
          </a>
          <button type="button" className="product-modal__close" onClick={onClose} aria-label="Cerrar">
            <IconClose />
          </button>
        </header>

        <div className="product-modal__grid">
          <div className="product-modal__gallery">
            <div className="product-modal__gallery-main">
              <img
                src={galleryImages[imgIndex]}
                alt={detail.name}
                className="product-modal__gallery-img"
                width={800}
                height={1000}
              />
              {galleryImages.length > 1 && (
                <>
                  <button type="button" className="product-modal__gallery-nav product-modal__gallery-nav--prev" onClick={prevImg} aria-label="Imagen anterior">
                    <IconChevronLeft />
                  </button>
                  <button type="button" className="product-modal__gallery-nav product-modal__gallery-nav--next" onClick={nextImg} aria-label="Imagen siguiente">
                    <IconChevronRight />
                  </button>
                </>
              )}
            </div>
            {galleryImages.length > 1 && (
              <div className="product-modal__gallery-dots" role="tablist" aria-label="Miniaturas">
                {galleryImages.map((src, i) => (
                  <button
                    key={`${effectiveColorId}-${i}-${src}`}
                    type="button"
                    role="tab"
                    aria-selected={i === imgIndex}
                    className={`product-modal__dot${i === imgIndex ? ' product-modal__dot--active' : ''}`}
                    onClick={() => setImgIndex(i)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="product-modal__info">
            <h2 id="product-modal-title" className="product-modal__title">
              {detail.name.toUpperCase()}
            </h2>

            <p className="product-modal__price">{money.format(detail.price)}</p>
            <p className="product-modal__tax">Precio sin impuestos {moneyDec.format(noTax)}</p>

            {detail.freeShipping ? (
              <p className="product-modal__ship-note product-modal__ship-note--ok">Envío gratis en esta compra</p>
            ) : (
              <p className="product-modal__ship-note">
                Envío gratis superando los {money.format(FREE_SHIPPING_MIN)}
                {needsMoreForFreeShip > 0 && (
                  <span className="product-modal__ship-gap">
                    {' '}
                    (te faltan {money.format(needsMoreForFreeShip)})
                  </span>
                )}
              </p>
            )}

            <p className="product-modal__installments">
              {detail.installments} cuotas sin interés de {money.format(perInstallment)}
            </p>

            {detail.colors.length > 1 && (
              <div className="product-modal__field">
                <span className="product-modal__label">Color</span>
                <div className="product-modal__swatches" role="list">
                  {detail.colors.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      role="listitem"
                      className={`product-modal__swatch${effectiveColorId === c.id ? ' product-modal__swatch--active' : ''}${
                        c.swatch === 'split' ? ' product-modal__swatch--split' : ''
                      }`}
                      style={c.swatch === 'split' || !c.hex ? undefined : { '--swatch': c.hex }}
                      title={c.label}
                      aria-label={c.label}
                      aria-pressed={effectiveColorId === c.id}
                      onClick={() => setColorId(c.id)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="product-modal__field">
              <div className="product-modal__label-row">
                <span className="product-modal__label">Talle</span>
                <button type="button" className="product-modal__linkish">
                  + guía de talles
                </button>
              </div>
              <div className="product-modal__sizes">
                {detail.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`product-modal__size${size === s ? ' product-modal__size--active' : ''}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <p className="product-modal__stock-msg">¡No te lo pierdas!</p>
            <p className="product-modal__stock-count">{detail.stock} en stock</p>

            <div className="product-modal__buy-row">
              <div className="product-modal__qty">
                <button type="button" aria-label="Menos" onClick={decQty}>
                  −
                </button>
                <span aria-live="polite">{qty}</span>
                <button type="button" aria-label="Más" onClick={incQty}>
                  +
                </button>
              </div>
              <button
                type="button"
                className="product-modal__add-cart"
                onClick={handleAddToCart}
                disabled={!size || !onAddToCart}
              >
                Agregar al carrito
              </button>
            </div>

            <p className="product-modal__desc">{detail.description}</p>
            <p className="product-modal__fit">
              <strong>{detail.fit}</strong>
            </p>

            <div className="product-modal__accordions">
              <button type="button" className="product-modal__acc-trigger" onClick={() => toggleAcc('detalles')}>
                <span>Detalles</span>
                <IconChevronAccordion open={openAcc === 'detalles'} />
              </button>
              {openAcc === 'detalles' && (
                <ul className="product-modal__acc-body">
                  {detail.detailBullets.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}

              <button type="button" className="product-modal__acc-trigger" onClick={() => toggleAcc('composicion')}>
                <span>Composición</span>
                <IconChevronAccordion open={openAcc === 'composicion'} />
              </button>
              {openAcc === 'composicion' && <p className="product-modal__acc-body product-modal__acc-plain">{detail.composition}</p>}

              <button type="button" className="product-modal__acc-trigger" onClick={() => toggleAcc('envio')}>
                <span>Envío</span>
                <IconChevronAccordion open={openAcc === 'envio'} />
              </button>
              {openAcc === 'envio' && <p className="product-modal__acc-body product-modal__acc-plain">{detail.shippingInfo}</p>}
            </div>

            <p className="product-modal__sku">SKU {detail.sku}</p>
          </div>
        </div>
      </div>

      <a href={waHref} className="product-modal__wa" target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  )
}
