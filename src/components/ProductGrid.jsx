import { useMemo } from 'react'
import { categoryLabels, products } from '../data/products'
import { ProductCard } from './ProductCard'

function genderLine(g) {
  if (g === 'mujer') return 'Mujer'
  if (g === 'hombre') return 'Hombre'
  return 'Todo el catálogo'
}

function buildSubtitle(catalogGender, catalogCategory, searchQuery) {
  const parts = [genderLine(catalogGender)]
  if (catalogCategory && categoryLabels[catalogCategory]) {
    parts.push(categoryLabels[catalogCategory])
  }
  const base = parts.join(' · ')
  const q = searchQuery.trim()
  if (!q) return base
  return `${base} · Búsqueda: “${q}”`
}

function matchesProductName(name, query) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return name.toLowerCase().includes(q)
}

export function ProductGrid({ catalogGender, catalogCategory, searchQuery = '', onOpenProduct }) {
  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const genderOk = catalogGender === 'all' || p.gender === catalogGender
        const catOk = catalogCategory == null || p.category === catalogCategory
        const nameOk = matchesProductName(p.name, searchQuery)
        return genderOk && catOk && nameOk
      }),
    [catalogGender, catalogCategory, searchQuery],
  )

  const subtitle = buildSubtitle(catalogGender, catalogCategory, searchQuery)

  return (
    <section id="novedades" className="product-section" aria-labelledby="novedades-title">
      <h2 id="novedades-title" className="section-title section-title--center">
        Nuevos ingresos
        <span className="product-section__subtitle">{subtitle}</span>
      </h2>
      {filtered.length === 0 ? (
        <p className="product-section__empty">
          {searchQuery.trim()
            ? 'No encontramos prendas con ese nombre. Probá con otra palabra clave.'
            : 'No hay productos en esta sección por ahora.'}
        </p>
      ) : (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onOpenDetail={onOpenProduct} />
          ))}
        </div>
      )}
    </section>
  )
}
