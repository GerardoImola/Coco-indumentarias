export function StoreFooter({ onOpenHelp, onOpenHistory }) {
  return (
    <footer className="store-footer">
      <div className="store-footer__grid">
        <div>
          <h3 className="store-footer__heading">Categorías</h3>
          <ul className="store-footer__list">
            <li>
              <a href="#mujer">Mujer</a>
            </li>
            <li>
              <a href="#hombre">Hombre</a>
            </li>
            <li>
              <a href="#">Complementos</a>
            </li>
            <li>
              <a href="#">Gift card</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="store-footer__heading">Empresa</h3>
          <ul className="store-footer__list">
            <li>
              <a
                href="#nuestra-historia"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenHistory?.()
                }}
              >
                Nuestra historia
              </a>
            </li>
            <li>
              <a href="#">Cuidado de prendas</a>
            </li>
            <li>
              <a href="#">Términos y condiciones</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="store-footer__heading">Te ayudamos</h3>
          <ul className="store-footer__list">
            <li>
              <a
                href="#ayuda"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenHelp?.('cambios')
                }}
              >
                Cambios y devoluciones
              </a>
            </li>
            <li>
              <a
                href="#ayuda"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenHelp?.('pagos')
                }}
              >
                Formas de pago
              </a>
            </li>
            <li>
              <a
                href="#ayuda"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenHelp?.('envio')
                }}
              >
                Envío y seguimiento
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="store-footer__bottom">
        <div className="store-footer__brand">
          <img
            src="/logo-coco.png"
            alt="Coco Indumentarias"
            className="store-footer__logo-img"
            width={186}
            height={186}
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="store-footer__copy">© {new Date().getFullYear()} · Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
