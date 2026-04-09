import { bankTransferHelpAnswer } from './bankTransfer'

/** Secciones de la página Ayuda (centro de ayuda tipo FAQ). */
export const helpSections = [
  {
    id: 'envio',
    title: 'Envío y seguimiento',
    items: [
      {
        id: 'e1',
        question: '¿Cuáles son los métodos de envío?',
        answer:
          'Trabajamos con envíos a domicilio y sucursales de correo según tu zona. En el área metropolitana podés consultar por entrega coordinada o retiro en local cuando esté disponible.',
      },
      {
        id: 'e2',
        question: '¿Cuál es el costo de entrega?',
        answer:
          'El costo depende del destino y del volumen del pedido. Te lo informamos antes de confirmar la compra o podés consultarnos por WhatsApp con tu código postal.',
      },
      {
        id: 'e3',
        question: '¿Puedo tener seguimiento de mi pedido?',
        answer:
          'Sí. Cuando despachemos tu pedido te enviamos el número de seguimiento o los datos para coordinar la entrega. Si no recibís el mail, escribinos y te lo reenviamos.',
      },
    ],
  },
  {
    id: 'pagos',
    title: 'Formas de pago',
    items: [
      {
        id: 'p1',
        question: '¿Cuáles son los métodos de pago?',
        answer:
          'En el checkout podés elegir tarjeta de crédito o débito (demo) o transferencia bancaria. También podés coordinar el pago por WhatsApp.',
      },
      {
        id: 'p2',
        question: '¿Cuáles son los datos para transferencia bancaria?',
        answer: bankTransferHelpAnswer,
      },
    ],
  },
  {
    id: 'cambios',
    title: 'Cambios y devoluciones',
    items: [
      {
        id: 'c1',
        question: '¿Cuáles son los plazos para cambios?',
        answer:
          'Los cambios por talle o modelo se gestionan dentro del plazo indicado en nuestras políticas, con la prenda sin uso, con etiquetas y comprobante de compra. Escribinos para coordinar el paso a paso.',
      },
      {
        id: 'c2',
        question: '¿Puedo devolver un producto?',
        answer:
          'Sí, cuando corresponda por falla o arrepentimiento según la normativa vigente. Conservá el producto en su estado original y contactanos con el número de pedido para indicarte cómo proceder.',
      },
      {
        id: 'c3',
        question: 'Botón de arrepentimiento',
        answer:
          'Si compraste a distancia podés ejercer el derecho de arrepentimiento en los plazos legales. Escribinos por WhatsApp o mail con tus datos y número de pedido y te guiamos en el proceso.',
        muted: true,
      },
    ],
  },
]
