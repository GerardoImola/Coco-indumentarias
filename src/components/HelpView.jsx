import { useEffect, useId, useState } from 'react'
import { helpSections } from '../data/helpContent'
import { WHATSAPP_PHONE } from '../data/productDetail'

function IconPlus({ open }) {
  return (
    <span
      className="help-page__icon"
      aria-hidden
      style={{ transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s ease' }}
    >
      +
    </span>
  )
}

export function HelpView({ focusSection = 'envio' }) {
  const baseId = useId()
  const [openKey, setOpenKey] = useState(null)

  useEffect(() => {
    const el = document.getElementById(`help-section-${focusSection}`)
    if (el) {
      requestAnimationFrame(() =>
        el.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      )
    }
  }, [focusSection])

  const toggle = (key) => {
    setOpenKey((prev) => (prev === key ? null : key))
  }

  return (
    <div className="help-page" id="ayuda">
      <div className="help-page__inner">
        <h1 className="help-page__title">Ayuda</h1>

        {helpSections.map((section) => (
          <section
            key={section.id}
            id={`help-section-${section.id}`}
            className="help-page__block"
            aria-labelledby={`${baseId}-${section.id}-h`}
          >
            <h2 id={`${baseId}-${section.id}-h`} className="help-page__section-title">
              {section.title}
            </h2>
            <ul className="help-page__list" role="list">
              {section.items.map((item) => {
                const key = `${section.id}-${item.id}`
                const isOpen = openKey === key
                const isMuted = item.muted

                return (
                  <li key={item.id} className="help-page__item">
                    <button
                      type="button"
                      className={`help-page__question${isMuted ? ' help-page__question--muted' : ''}`}
                      aria-expanded={isOpen}
                      id={`${baseId}-q-${key}`}
                      onClick={() => toggle(key)}
                    >
                      <span className="help-page__question-text">{item.question}</span>
                      <IconPlus open={isOpen} />
                    </button>
                    <div
                      id={`${baseId}-a-${key}`}
                      role="region"
                      aria-labelledby={`${baseId}-q-${key}`}
                      className="help-page__panel"
                      hidden={!isOpen}
                    >
                      <p className="help-page__answer">{item.answer}</p>
                      {item.muted && (
                        <a
                          href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                            'Hola Coco Indumentarias, consulto por el arrepentimiento de compra.',
                          )}`}
                          className="help-page__wa-link"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Consultar por WhatsApp
                        </a>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
