export function HeroSection({ onNavigateCatalog }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=85"
          alt=""
          className="hero__img"
          width={1920}
          height={1080}
          decoding="async"
        />
        <div className="hero__overlay" />
      </div>
      <div className="hero__content">
        <p className="hero__eyebrow">Colección Otoño — Invierno</p>
        <h1 id="hero-title" className="hero__title">
          Diseños con carácter
        </h1>
        <p className="hero__lead">
          Indumentaria y complementos seleccionados, pensados para durar.
        </p>
        <div className="hero__ctas">
          <a
            className="btn btn--primary"
            href="#novedades"
            onClick={(e) => {
              e.preventDefault()
              onNavigateCatalog?.({ gender: 'all', category: null })
            }}
          >
            Ver novedades
          </a>
          <a
            className="btn btn--ghost"
            href="#novedades"
            onClick={(e) => {
              e.preventDefault()
              onNavigateCatalog?.({ gender: 'mujer', category: null })
            }}
          >
            Mujer
          </a>
          <a
            className="btn btn--ghost"
            href="#novedades"
            onClick={(e) => {
              e.preventDefault()
              onNavigateCatalog?.({ gender: 'hombre', category: null })
            }}
          >
            Hombre
          </a>
        </div>
      </div>
    </section>
  )
}
