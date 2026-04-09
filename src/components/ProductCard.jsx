const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

export function ProductCard({ product, onOpenDetail }) {
  const perInstallment = Math.round(product.price / product.installments)
  const galleryCount =
    product.images?.length ?? (product.image ? 1 : 0)
  const hasGallery = galleryCount > 1

  const open = (e) => {
    e.preventDefault()
    onOpenDetail?.(product)
  }

  return (
    <article className="product-card">
      <button type="button" className="product-card__media-link" onClick={open}>
        <div className="product-card__media">
          <img src={product.image} alt={product.name} width={640} height={800} loading="lazy" />
          {product.freeShipping && (
            <span className="product-card__badge">Envío gratis</span>
          )}
          {hasGallery && (
            <span className="product-card__gallery-hint">{galleryCount} fotos</span>
          )}
        </div>
      </button>
      <div className="product-card__body">
        <h3 className="product-card__name">
          <button type="button" className="product-card__name-btn" onClick={open}>
            {product.name}
          </button>
        </h3>
        <p className="product-card__price">{money.format(product.price)}</p>
        <p className="product-card__installments">
          {product.installments} cuotas sin interés de {money.format(perInstallment)}
        </p>
        <button type="button" className="product-card__btn" onClick={open}>
          Agregar al carrito
        </button>
      </div>
    </article>
  )
}
