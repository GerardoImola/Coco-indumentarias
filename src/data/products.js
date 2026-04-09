const img = (n) => `/images/coco/hombre-${n}.png`

const tnfNieveImages = [
  '/images/coco/hombre-1-tnf-nieve-front.png',
  '/images/coco/hombre-1-tnf-nieve-back.png',
  '/images/coco/hombre-1-tnf-nieve-flat.png',
]

const chalecoTnfImages = [
  '/images/coco/hombre-chaleco-tnf-1.png',
  '/images/coco/hombre-chaleco-tnf-2.png',
  '/images/coco/hombre-chaleco-tnf-3.png',
  '/images/coco/hombre-chaleco-tnf-4.png',
]

/** Solo fotos 3 y 4 (variante “Negro”). */
const chalecoTnfImagesNegro = [chalecoTnfImages[2], chalecoTnfImages[3]]

/** Solo fotos 1 y 2 (variante “Negro / gris”). */
const chalecoTnfImagesBicolor = [chalecoTnfImages[0], chalecoTnfImages[1]]

const rompeTnfImages = [
  '/images/coco/hombre-rompe-tnf-1.png',
  '/images/coco/hombre-rompe-tnf-2.png',
  '/images/coco/hombre-rompe-tnf-3.png',
  '/images/coco/hombre-rompe-tnf-4.png',
  '/images/coco/hombre-rompe-tnf-5.png',
  '/images/coco/hombre-rompe-tnf-6.png',
  '/images/coco/hombre-rompe-tnf-7.png',
]

const rompeTnfImagesNegro = [rompeTnfImages[0], rompeTnfImages[1], rompeTnfImages[2]]
const rompeTnfImagesGrisClaro = [rompeTnfImages[3], rompeTnfImages[4]]
const rompeTnfImagesGrisOscuro = [rompeTnfImages[5], rompeTnfImages[6]]

const parkaMujerImages = [
  '/images/coco/mujer-parka-1.png',
  '/images/coco/mujer-parka-2.png',
  '/images/coco/mujer-parka-3.png',
  '/images/coco/mujer-parka-4.png',
  '/images/coco/mujer-parka-5.png',
]

/** Marrón oscuro: fotos 1–3 y detalle espalda/capucha (5). */
const parkaMujerMarron = [
  parkaMujerImages[0],
  parkaMujerImages[1],
  parkaMujerImages[2],
  parkaMujerImages[4],
]

const mujerChalecoPufferNegroImages = [
  '/images/coco/mujer-chaleco-puffer-negro-1.png',
  '/images/coco/mujer-chaleco-puffer-negro-2.png',
]

/** Frente, espalda, detalle bolsillo / ruedo. */
const mujerChalecoPufferMarronImages = [
  '/images/coco/mujer-chaleco-puffer-marron-1.png',
  '/images/coco/mujer-chaleco-puffer-marron-2.png',
  '/images/coco/mujer-chaleco-puffer-marron-3.png',
]

const mujerChalecoEcocueroImages = ['/images/coco/mujer-chaleco-ecocuero-1.png']

/** Etiquetas para el subtítulo del catálogo (misma clave que `category` en cada producto). */
export const categoryLabels = {
  camperas: 'Camperas y abrigos',
  sweaters: 'Sweaters y poleras',
  remeras: 'Remeras',
  pantalones: 'Pantalones',
  calzado: 'Calzado',
  camisas: 'Camisas',
  accesorios: 'Accesorios',
  carteras: 'Carteras y bolsos',
  cinturones: 'Cinturones',
  panuelos: 'Pañuelos',
}

/**
 * Catálogo: `image` = miniatura; `images` = galería en el modal.
 * `category` = clave que coincide con `categoryKey` del menú (camperas, pantalones, …).
 */
export const products = [
  {
    id: '6',
    gender: 'mujer',
    category: 'camperas',
    name: 'Parka C-Piel Desmontable',
    price: 248000,
    image: parkaMujerMarron[0],
    images: [...parkaMujerMarron],
    freeShipping: true,
    installments: 3,
    sku: 'COCO-M-PARKA-CP-2026',
    description:
      'Parka con capucha y pelo sintético desmontable (C-Piel). Tafeta técnica, bolsillos cargo y detalle de cierre y broches a presión. Color marrón oscuro.',
    fit: 'Corte medio',
    colors: [
      {
        id: 'marronOscuro',
        label: 'Marrón oscuro',
        hex: '#4a3428',
        images: [...parkaMujerMarron],
      },
    ],
    detailBullets: [
      'Pelo desmontable en capucha con broches a presión.',
      'Bolsillos cargo con solapa y bolsillo vertical en el pecho.',
      'Capucha integrada y puños ajustables.',
    ],
    composition:
      'Exterior: tafeta sintética. Forro y relleno según etiqueta del producto. Pelo sintético desmontable.',
  },
  {
    id: '8',
    gender: 'mujer',
    category: 'camperas',
    name: 'Chaleco Puffer',
    price: 145000,
    image: mujerChalecoPufferMarronImages[0],
    images: [...mujerChalecoPufferMarronImages],
    freeShipping: false,
    installments: 3,
    sku: 'COCO-M-CHALECO-PUFFER-2026',
    description:
      'Chaleco puffer sin mangas, acolchado horizontal, cuello alto y cierre frontal. Buckingham Polo Club. Bolsillo lateral con cierre. En marrón chocolate y negro.',
    fit: 'Corte medio',
    colors: [
      {
        id: 'marron',
        label: 'Marrón',
        hex: '#4a3028',
        images: [...mujerChalecoPufferMarronImages],
      },
      {
        id: 'negro',
        label: 'Negro',
        hex: '#141414',
        images: [...mujerChalecoPufferNegroImages],
      },
    ],
    detailBullets: [
      'Relleno sintético tipo puffer con costuras horizontales.',
      'Cierre delantero y bolsillo lateral con zipper.',
      'Marca Buckingham Polo Club.',
    ],
    composition:
      'Exterior: poliéster o nylon según etiqueta. Relleno y forro según fabricante. Lavado suave o a mano.',
  },
  {
    id: '9',
    gender: 'mujer',
    category: 'camperas',
    name: 'Chaleco ecocuero',
    price: 155000,
    image: mujerChalecoEcocueroImages[0],
    images: [...mujerChalecoEcocueroImages],
    freeShipping: false,
    installments: 3,
    sku: 'COCO-M-CHALECO-ECOCUERO-2026',
    description:
      'Chaleco puffer sin mangas en ecocuero con terminación brillante, acolchado horizontal y cuello alto. Cierre frontal con tirador metálico. Buckingham Polo Club. Color camel.',
    fit: 'Corte medio',
    colors: [
      {
        id: 'camel',
        label: 'Camel',
        hex: '#c4a574',
        images: [...mujerChalecoEcocueroImages],
      },
    ],
    detailBullets: [
      'Ecocuero sintético con aspecto de cuero y brillo suave.',
      'Costuras horizontales tipo puffer; sin mangas.',
      'Marca Buckingham Polo Club.',
    ],
    composition:
      'Exterior: ecocuero (poliéster PU u similar según etiqueta). Relleno y forro según fabricante. No planchar sobre el ecocuero; consultá etiqueta.',
  },
  {
    id: '1',
    gender: 'hombre',
    category: 'camperas',
    name: 'Campera The North Face nieve',
    price: 189000,
    image: tnfNieveImages[0],
    images: [...tnfNieveImages],
    freeShipping: true,
    installments: 3,
  },
  {
    id: '2',
    gender: 'hombre',
    category: 'camperas',
    name: 'Rompevientos Camuflada Wonder',
    price: 172000,
    image: img(2),
    images: [img(2), img(3),img(7)],
    freeShipping: true,
    installments: 3,
  },
  {
    id: '3',
    gender: 'hombre',
    category: 'pantalones',
    name: 'Pantalón Nylon Cargo Brat',
    price: 112000,
    image: img(4),
    freeShipping: false,
    installments: 3,
  },
  {
    id: '4',
    gender: 'hombre',
    category: 'camperas',
    name: 'Rompevientos The North Face',
    price: 285000,
    image: rompeTnfImagesNegro[0],
    images: [...rompeTnfImages],
    freeShipping: true,
    installments: 3,
    sku: 'COCO-H-ROMPE-TNF-2026',
    description:
      'Rompevientos The North Face: tejido liviano resistente al viento, capucha con ajuste, cierre frontal y bolsillos con zipper. Disponible en negro, gris claro y gris oscuro.',
    fit: 'Corte regular',
    colors: [
      {
        id: 'negro',
        label: 'Negro',
        hex: '#141414',
        images: [...rompeTnfImagesNegro],
      },
      {
        id: 'grisClaro',
        label: 'Gris claro',
        hex: '#c8c6c3',
        images: [...rompeTnfImagesGrisClaro],
      },
      {
        id: 'grisOscuro',
        label: 'Gris oscuro',
        hex: '#3d3d3d',
        images: [...rompeTnfImagesGrisOscuro],
      },
    ],
    detailBullets: [
      'Logo bordado The North Face en el pecho.',
      'Capucha con cordón y cuello alto; puños elásticos.',
      'Bolsillos laterales con cierre.',
      'Ideal para ciudad y salidas outdoor livianas.',
    ],
    composition:
      'Exterior: poliéster u otro sintético según etiqueta. Lavado suave o a mano salvo indicación contraria.',
  },
  {
    id: '5',
    gender: 'hombre',
    category: 'camperas',
    name: 'Campera ALASKA The North Face',
    price: 320000,
    image: img(6),
    images: [img(6), img(9), img(8)],
    freeShipping: true,
    installments: 3,
  },
  {
    id: '7',
    gender: 'hombre',
    category: 'camperas',
    name: 'Chaleco térmico desmontable TNF',
    price: 168000,
    image: chalecoTnfImagesNegro[0],
    images: [...chalecoTnfImages],
    freeShipping: true,
    installments: 3,
    sku: 'COCO-H-CHALECO-TNF-2026',
    description:
      'Chaleco puffer The North Face: canesú y cuello en gris oscuro, cuerpo negro. Acolchado térmico, forro interior reflectante, cierre frontal y bolsillos con cierre. Sistema modular desmontable (capucha / mangas según modelo).',
    fit: 'Corte regular',
    colors: [
      {
        id: 'negro',
        label: 'Negro',
        hex: '#121212',
        images: [...chalecoTnfImagesNegro],
      },
      {
        id: 'bicolor',
        label: 'Negro / gris',
        swatch: 'split',
        images: [...chalecoTnfImagesBicolor],
      },
    ],
    detailBullets: [
      'Logo bordado The North Face en el pecho.',
      'Relleno tipo puffer con costuras horizontales; capucha acolchada desmontable.',
      'Forro interior metalizado para retención de calor.',
      'Cierre central y bolsillos laterales con zipper.',
    ],
    composition:
      'Exterior: poliéster. Relleno sintético y forro según etiqueta del fabricante. Lavado suave o a mano salvo indicación contraria.',
  },
]

export const navCategories = [
  {
    label: 'Mujer',
    href: '#mujer',
    catalogFilter: 'mujer',
    children: [
      { label: 'Novedades', href: '#novedades', categoryKey: null },
      { label: 'Abrigos y camperas', href: '#', categoryKey: 'camperas' },
      { label: 'Sweaters y poleras', href: '#', categoryKey: 'sweaters' },
      { label: 'Remeras', href: '#', categoryKey: 'remeras' },
      { label: 'Pantalones', href: '#', categoryKey: 'pantalones' },
      { label: 'Calzado', href: '#', categoryKey: 'calzado' },
      { label: 'Accesorios', href: '#', categoryKey: 'accesorios' },
    ],
  },
  {
    label: 'Hombre',
    href: '#hombre',
    catalogFilter: 'hombre',
    children: [
      { label: 'Novedades', href: '#novedades', categoryKey: null },
      { label: 'Camperas y buzos', href: '#', categoryKey: 'camperas' },
      { label: 'Camisas', href: '#', categoryKey: 'camisas' },
      { label: 'Remeras', href: '#', categoryKey: 'remeras' },
      { label: 'Pantalones', href: '#', categoryKey: 'pantalones' },
      { label: 'Calzado', href: '#', categoryKey: 'calzado' },
    ],
  },
  {
    label: 'Complementos',
    href: '#',
    catalogFilter: 'all',
    children: [
      { label: 'Carteras y bolsos', href: '#', categoryKey: 'carteras' },
      { label: 'Cinturones', href: '#', categoryKey: 'cinturones' },
      { label: 'Pañuelos', href: '#', categoryKey: 'panuelos' },
    ],
  },
  { label: 'Gift card', href: '#gift-cards', giftCardNav: true, children: [] },
]

export const collectionTiles = [
  {
    title: 'Camperas de cuero',
    subtitle: 'Colección Otoño — Invierno',
    image:
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=900&q=80',
    cta: 'Comprar',
  },
  {
    title: 'Sacos y tapados',
    subtitle: 'Diseños con carácter',
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=80',
    cta: 'Ver más',
  },
  {
    title: 'Calzado',
    subtitle: 'Borcegos y botas',
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&q=80',
    cta: 'Explorar',
  },
  {
    title: 'Accesorios',
    subtitle: 'Carteras y cintos',
    image:
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=900&q=80',
    cta: 'Descubrir',
  },
]
