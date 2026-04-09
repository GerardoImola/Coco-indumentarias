import { useMemo, useState } from 'react'
import { giftCardProducts } from '../data/giftCards'
import { WHATSAPP_PHONE } from '../data/productDetail'

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

function IconGrid() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function GiftCardsView() {
  const [sortBy, setSortBy] = useState('price-asc')

  const sorted = useMemo(() => {
    const list = [...giftCardProducts]
    list.sort((a, b) => (sortBy === 'price-desc' ? b.price - a.price : a.price - b.price))
    return list
  }, [sortBy])

  const waBase = `https://wa.me/${WHATSAPP_PHONE}?text=`

  return (
    <div id="gift-cards" className="gift-cards">
      <header className="gift-cards__hero">
        <div className="gift-cards__hero-bg" />
        <div className="gift-cards__hero-shade" />
        <h1 className="gift-cards__hero-title">Tarjetas de regalo</h1>
      </header>

      <div className="gift-cards__toolbar">
        <button
          type="button"
          className="gift-cards__sort"
          aria-expanded="false"
          aria-haspopup="listbox"
          onClick={() => setSortBy((s) => (s === 'price-asc' ? 'price-desc' : 'price-asc'))}
        >
          Ordenar por precio {sortBy === 'price-asc' ? '↑' : '↓'}
        </button>
        <span className="gift-cards__toolbar-icon" aria-hidden title="Vista de grilla">
          <IconGrid />
        </span>
      </div>

      <div className="gift-cards__grid">
        {sorted.map((card) => {
          const per = Math.round(card.price / card.installments)
          const msg = encodeURIComponent(
            `Hola Coco Indumentarias, quiero consultar por la tarjeta de regalo de ${money.format(card.price)}.`,
          )
          return (
            <article key={card.id} className="gift-cards__card">
              <div className="gift-cards__card-media">
                <img
                  src="logo-coco.png"
                  alt=""
                  width={640}
                  height={480}
                  loading="lazy"
                />
              </div>
              <div className="gift-cards__card-body">
                <h2 className="gift-cards__card-title">Tarjeta de regalo</h2>
                <p className="gift-cards__card-price">{money.format(card.price)}</p>
                <p className="gift-cards__card-installments">
                  {card.installments} cuotas sin interés de {money.format(per)}
                </p>
                <a
                  className="gift-cards__card-btn"
                  href={`${waBase}${msg}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Consultar
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
