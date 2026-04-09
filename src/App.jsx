import { useCallback, useMemo, useState } from 'react'
import { AnnouncementBar } from './components/AnnouncementBar'
import { GiftCardsView } from './components/GiftCardsView'
import { HelpView } from './components/HelpView'
import { HistoryView } from './components/HistoryView'
import { HeroSection } from './components/HeroSection'
import { ProductDetailModal } from './components/ProductDetailModal'
import { ProductGrid } from './components/ProductGrid'
import { CartAddToast } from './components/CartAddToast'
import { CartDrawer } from './components/CartDrawer'
import { CheckoutView } from './components/CheckoutView'
import { StoreFooter } from './components/StoreFooter'
import { StoreHeader } from './components/StoreHeader'
import { WhatsAppFab } from './components/WhatsAppFab'
import { scrollToNovedades } from './utils/catalogNav'
import './store.css'

function mergeCartLine(prev, line) {
  const key = `${line.productId}|${line.colorId}|${line.size}`
  const idx = prev.findIndex((l) => `${l.productId}|${l.colorId}|${l.size}` === key)
  const maxQty = line.stock ?? 999
  const addQty = Math.min(maxQty, line.quantity)
  if (idx >= 0) {
    const nextQty = Math.min(maxQty, prev[idx].quantity + addQty)
    const copy = [...prev]
    copy[idx] = { ...copy[idx], quantity: nextQty }
    return copy
  }
  return [...prev, { ...line, quantity: addQty }]
}

function cartTotalItems(lines) {
  return lines.reduce((n, l) => n + l.quantity, 0)
}

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartLines, setCartLines] = useState([])
  const [catalogGender, setCatalogGender] = useState('all')
  const [catalogCategory, setCatalogCategory] = useState(null)
  const [pageView, setPageView] = useState('shop')
  const [helpFocusSection, setHelpFocusSection] = useState('envio')
  const [cartOpen, setCartOpen] = useState(false)
  const [cartAddToast, setCartAddToast] = useState(null)
  const [catalogSearch, setCatalogSearch] = useState('')

  const navigateCatalog = useCallback((payload) => {
    setPageView('shop')
    if (typeof payload === 'string') {
      setCatalogGender(payload)
      setCatalogCategory(null)
    } else {
      const { gender, category } = payload
      if (gender !== undefined) setCatalogGender(gender)
      if (category !== undefined) setCatalogCategory(category)
    }
    requestAnimationFrame(() => scrollToNovedades())
  }, [])

  const showGiftCards = useCallback(() => {
    setPageView('giftcards')
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
  }, [])

  const showHelp = useCallback((sectionId = 'envio') => {
    setHelpFocusSection(sectionId)
    setPageView('help')
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
  }, [])

  const showHistory = useCallback(() => {
    setPageView('history')
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
  }, [])

  const showShop = useCallback(() => {
    setPageView('shop')
  }, [])

  const dismissCartToast = useCallback(() => setCartAddToast(null), [])

  const addToCart = useCallback((line) => {
    setCartLines((prev) => mergeCartLine(prev, line))
    setCartAddToast({
      image: line.image,
      name: line.name,
      colorLabel: line.colorLabel,
      size: line.size,
      quantity: line.quantity,
      unitPrice: line.price,
    })
  }, [])

  const removeCartLine = useCallback((productId, colorId, size) => {
    const k = `${productId}|${colorId}|${size}`
    setCartLines((prev) => prev.filter((l) => `${l.productId}|${l.colorId}|${l.size}` !== k))
  }, [])

  const changeLineQty = useCallback((productId, colorId, size, nextQty) => {
    setCartLines((prev) =>
      prev.map((l) => {
        if (`${l.productId}|${l.colorId}|${l.size}` !== `${productId}|${colorId}|${size}`) return l
        const max = l.stock ?? 999
        const q = Math.max(1, Math.min(max, nextQty))
        return { ...l, quantity: q }
      }),
    )
  }, [])

  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const continueShopping = useCallback(() => {
    setCartOpen(false)
    setPageView('shop')
    requestAnimationFrame(() => scrollToNovedades())
  }, [])

  const startCheckout = useCallback(() => {
    if (cartLines.length === 0) return
    setSelectedProduct(null)
    setPageView('checkout')
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
  }, [cartLines.length])

  const exitCheckoutAfterSuccess = useCallback(() => {
    setPageView('shop')
    setCartLines([])
  }, [])

  const cartCount = useMemo(() => cartTotalItems(cartLines), [cartLines])

  const submitCatalogSearch = useCallback(() => {
    requestAnimationFrame(() => scrollToNovedades())
  }, [])

  return (
    <div className="app-shell">
      <AnnouncementBar />
      <StoreHeader
        catalogGender={catalogGender}
        catalogCategory={catalogCategory}
        pageView={pageView}
        cartCount={cartCount}
        searchQuery={catalogSearch}
        onSearchChange={setCatalogSearch}
        onSearchSubmit={submitCatalogSearch}
        onClearSearch={() => setCatalogSearch('')}
        onNavigateCatalog={navigateCatalog}
        onShowShop={showShop}
        onShowGiftCards={showGiftCards}
        onOpenCart={openCart}
      />
      <main className="app-main">
        {pageView === 'checkout' ? (
          <CheckoutView
            lines={cartLines}
            onExit={() => setPageView('shop')}
            onExitAfterSuccess={exitCheckoutAfterSuccess}
          />
        ) : pageView === 'giftcards' ? (
          <GiftCardsView />
        ) : pageView === 'help' ? (
          <HelpView focusSection={helpFocusSection} />
        ) : pageView === 'history' ? (
          <HistoryView />
        ) : (
          <>
            <HeroSection onNavigateCatalog={navigateCatalog} />
            <ProductGrid
              catalogGender={catalogGender}
              catalogCategory={catalogCategory}
              searchQuery={catalogSearch}
              onOpenProduct={setSelectedProduct}
            />
          </>
        )}
      </main>
      <StoreFooter onOpenHelp={showHelp} onOpenHistory={showHistory} />
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}
      <CartDrawer
        open={cartOpen}
        onClose={closeCart}
        lines={cartLines}
        onRemoveLine={removeCartLine}
        onChangeQty={changeLineQty}
        onContinueShopping={continueShopping}
        onOpenProduct={setSelectedProduct}
        onStartCheckout={startCheckout}
      />
      <CartAddToast payload={cartAddToast} onDismiss={dismissCartToast} />
      {!selectedProduct && <WhatsAppFab />}
    </div>
  )
}

export default App
