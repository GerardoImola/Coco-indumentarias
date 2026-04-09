import { useState } from 'react'
import { navCategories } from '../data/products'

function IconSearch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.75" />
      <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconUser() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M5.5 20.5c1.5-3.5 4.2-5.5 6.5-5.5s5 2 6.5 5.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconCart() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6h15l-1.5 9H7.5L6 6zm0 0L5 3H2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="20" r="1.25" fill="currentColor" />
      <circle cx="18" cy="20" r="1.25" fill="currentColor" />
    </svg>
  )
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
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

function navLinkActive(catalogGender, cat, pageView) {
  if (cat.giftCardNav) return pageView === 'giftcards'
  if (pageView === 'giftcards' || pageView === 'checkout' || pageView === 'help' || pageView === 'history')
    return false
  if (cat.catalogFilter === 'mujer') return catalogGender === 'mujer'
  if (cat.catalogFilter === 'hombre') return catalogGender === 'hombre'
  return false
}

export function StoreHeader({
  catalogGender,
  catalogCategory,
  pageView,
  cartCount = 0,
  searchQuery = '',
  onSearchChange,
  onSearchSubmit,
  onClearSearch,
  onNavigateCatalog,
  onShowShop,
  onShowGiftCards,
  onOpenCart,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const go = (gender, category, closeMobile) => {
    onShowShop?.()
    onNavigateCatalog?.({ gender, category })
    if (closeMobile) setMobileOpen(false)
  }

  return (
    <header className="store-header">
      <div className="store-header__bar">
        <button
          type="button"
          className="store-header__menu-btn"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <IconClose /> : <IconMenu />}
          <span className="visually-hidden">{mobileOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>

        <a
          href="#"
          className="store-header__logo"
          onClick={(e) => {
            e.preventDefault()
            onClearSearch?.()
            onShowShop?.()
            onNavigateCatalog?.({ gender: 'all', category: null })
            requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
          }}
        >
          <img
            src="/logo-coco.png"
            alt="Coco Indumentarias"
            className="store-header__logo-img"
            width={148}
            height={148}
            decoding="async"
          />
        </a>

        <nav className="store-header__nav" aria-label="Categorías principales">
          <ul className="store-header__nav-list">
            {navCategories.map((cat) => (
              <li
                key={cat.label}
                className="store-header__nav-item"
                onMouseEnter={() => setOpenDropdown(cat.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={cat.href}
                  className={`store-header__nav-link${navLinkActive(catalogGender, cat, pageView) ? ' store-header__nav-link--active' : ''}`}
                  onClick={(e) => {
                    if (cat.giftCardNav) {
                      e.preventDefault()
                      onShowGiftCards?.()
                      return
                    }
                    if (cat.catalogFilter !== undefined) {
                      e.preventDefault()
                      go(cat.catalogFilter, null, false)
                    }
                  }}
                >
                  {cat.label}
                </a>
                {cat.children.length > 0 && openDropdown === cat.label && (
                  <div className="store-header__dropdown" role="menu">
                    <ul>
                      {cat.children.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            role="menuitem"
                            className={
                              catalogGender === cat.catalogFilter &&
                              (sub.categoryKey ?? null) === (catalogCategory ?? null)
                                ? 'store-header__dropdown-link--active'
                                : ''
                            }
                            onClick={(e) => {
                              e.preventDefault()
                              go(cat.catalogFilter ?? 'all', sub.categoryKey ?? null, false)
                            }}
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="store-header__actions">
          <a href="#" className="store-header__icon-btn" aria-label="Mi cuenta">
            <IconUser />
          </a>
          <button
            type="button"
            className="store-header__icon-btn store-header__cart"
            aria-label={`Carrito (${cartCount} ${cartCount === 1 ? 'artículo' : 'artículos'})`}
            aria-haspopup="dialog"
            onClick={() => onOpenCart?.()}
          >
            <IconCart />
            {cartCount > 0 && <span className="store-header__cart-count">{cartCount > 99 ? '99+' : cartCount}</span>}
          </button>
        </div>
      </div>

      {pageView === 'shop' && (
        <div className="store-header__search-band">
          <form
            className="store-header__search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              onSearchSubmit?.()
            }}
          >
            <label htmlFor="store-search-input" className="visually-hidden">
              Buscar por nombre de prenda
            </label>
            <input
              id="store-search-input"
              type="search"
              className="store-header__search-input"
              placeholder="Buscar por nombre..."
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              autoComplete="off"
              enterKeyHint="search"
            />
            {searchQuery.trim() ? (
              <button
                type="button"
                className="store-header__search-clear"
                onClick={() => onSearchChange?.('')}
                aria-label="Limpiar búsqueda"
              >
                ×
              </button>
            ) : null}
            <button type="submit" className="store-header__search-submit" aria-label="Buscar">
              <IconSearch />
            </button>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div id="mobile-nav" className="store-header__mobile">
          <ul>
            {navCategories.map((cat) => (
              <li key={cat.label}>
                <a
                  href={cat.href}
                  className={navLinkActive(catalogGender, cat, pageView) ? 'store-header__mobile-link--active' : ''}
                  onClick={(e) => {
                    if (cat.giftCardNav) {
                      e.preventDefault()
                      onShowGiftCards?.()
                      setMobileOpen(false)
                      return
                    }
                    if (cat.catalogFilter !== undefined) {
                      e.preventDefault()
                      go(cat.catalogFilter, null, true)
                    } else {
                      setMobileOpen(false)
                    }
                  }}
                >
                  {cat.label}
                </a>
                {cat.children.length > 0 && (
                  <ul className="store-header__mobile-sub">
                    {cat.children.map((sub) => (
                      <li key={sub.label}>
                        <a
                          href={sub.href}
                          className={
                            catalogGender === cat.catalogFilter &&
                            (sub.categoryKey ?? null) === (catalogCategory ?? null)
                              ? 'store-header__mobile-sublink--active'
                              : ''
                          }
                          onClick={(e) => {
                            e.preventDefault()
                            go(cat.catalogFilter ?? 'all', sub.categoryKey ?? null, true)
                          }}
                        >
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
