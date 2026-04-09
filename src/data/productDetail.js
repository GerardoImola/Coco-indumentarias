/** Umbral envío gratis (ARS) — alinear con AnnouncementBar si cambia */
export const FREE_SHIPPING_MIN = 400000

/** Número sin + ni espacios (wa.me). Ej. +54 9 3463 40-3199 → 5493463403199. */
export const WHATSAPP_PHONE = '5493463403199'

/**
 * Completa datos para la vista detalle / modal.
 * Podés agregar por producto: images[], colors[], sizes[], sku, stock, description, etc.
 */
export function enrichProduct(product) {
  if (!product) return null
  return {
    ...product,
    images: product.images?.length ? product.images : [product.image],
    colors: product.colors ?? [
      { id: 'u', label: 'Único', hex: '#2d2a26' },
    ],
    sizes: product.sizes ?? ['S', 'M', 'L', 'XL', 'XXL'],
    stock: product.stock ?? 2 + (parseInt(product.id, 10) % 4),
    sku: product.sku ?? `COCO-H-${product.id.padStart(2, '0')}-2026`,
    description:
      product.description ??
      'Prenda seleccionada de nuestro catálogo. Calidad y estilo para el día a día. Consultá por más talles y colores por mensaje directo.',
    fit: product.fit ?? 'Corte regular',
    detailBullets:
      product.detailBullets ?? [
        'Diseño pensado para uso urbano y outdoor.',
        'Consultá medidas exactas en guía de talles.',
        'Producto original. Revisá etiquetas al recibirlo.',
      ],
    composition:
      product.composition ??
      'Composición según etiqueta del fabricante. Lavado suave o a mano salvo indicación contraria.',
    shippingInfo:
      product.shippingInfo ??
      'Envíos a CABA y GBA en 3 a 7 días hábiles. Interior: plazos según correo. Recibís tracking por mensaje.',
  }
}

export function priceWithoutTax(price) {
  return price / 1.21
}
