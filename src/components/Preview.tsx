import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Download, Minus, Plus, X } from 'lucide-react'
import { asset } from '../lib/assets'
import { PreviewContext, type PreviewRequest } from './PreviewContext'

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<PreviewRequest | null>(null)
  const [page, setPage] = useState(0)
  const [zoom, setZoom] = useState(100)
  const closeButton = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLElement>(null)

  const openPreview = useCallback((next: PreviewRequest) => {
    setRequest(next)
    setPage(next.startPage ?? 0)
    setZoom(100)
  }, [])

  const close = useCallback(() => setRequest(null), [])
  const kind = request?.kind ?? 'guide'
  const pageCount = kind === 'guide' ? 8 : 4

  useEffect(() => {
    if (!request) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [request])

  useEffect(() => {
    if (!request) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'Tab' && dialog.current) {
        const focusable = Array.from(dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
      if (event.key === 'ArrowRight') setPage((current) => Math.min(current + 1, pageCount - 1))
      if (event.key === 'ArrowLeft') setPage((current) => Math.max(current - 1, 0))
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [request, close, pageCount])

  return (
    <PreviewContext.Provider value={{ openPreview }}>
      {children}
      {request && (
        <div className="preview-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) close()
        }}>
          <section ref={dialog} className="preview-window" role="dialog" aria-modal="true" aria-labelledby="preview-title">
            <header className="preview-titlebar">
              <div className="preview-file">
                <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
                <div>
                  <span className="eyebrow">Document public</span>
                  <h2 id="preview-title">{request.title}</h2>
                  <p>{request.slug}-{kind}-apercu.pdf</p>
                </div>
              </div>
              <div className="preview-actions">
                <a className="icon-button" href={asset(`apercus/${request.slug}/${kind}-apercu.pdf`)} target="_blank" rel="noreferrer" aria-label="Ouvrir l’aperçu PDF dans un nouvel onglet" title="Ouvrir le PDF">
                  <Download aria-hidden="true" />
                </a>
                <button ref={closeButton} className="icon-button" type="button" onClick={close} aria-label="Fermer l’aperçu"><X aria-hidden="true" /></button>
              </div>
            </header>
            <div className="preview-toolbar">
              <span className="flag flag-inline">Aperçu</span>
              <div className="zoom-controls" aria-label="Zoom de l’aperçu">
                <button type="button" className="icon-button" onClick={() => setZoom((value) => Math.max(75, value - 25))} disabled={zoom === 75} aria-label="Réduire"><Minus aria-hidden="true" /></button>
                <button type="button" className="zoom-value" onClick={() => setZoom(100)} aria-label="Réinitialiser le zoom">{zoom} %</button>
                <button type="button" className="icon-button" onClick={() => setZoom((value) => Math.min(175, value + 25))} disabled={zoom === 175} aria-label="Agrandir"><Plus aria-hidden="true" /></button>
              </div>
              <span className="preview-counter">Page {page + 1} / {pageCount}</span>
            </div>
            <div className="preview-canvas">
              <img
                className="preview-page-image"
                src={asset(`apercus/${request.slug}/${kind}-${String(page + 1).padStart(2, '0')}.webp`)}
                alt={`${request.title}, aperçu page ${page + 1}`}
                style={{ width: `${zoom}%` }}
              />
            </div>
            <footer className="preview-footer">
              <button className="button button-secondary" type="button" onClick={() => setPage((value) => Math.max(0, value - 1))} disabled={page === 0}>
                <ChevronLeft size={17} aria-hidden="true" /> Précédente
              </button>
              <div className="preview-dots" aria-label="Choisir une page">
                {Array.from({ length: pageCount }, (_, index) => (
                  <button key={index} type="button" className={index === page ? 'preview-dot active' : 'preview-dot'} onClick={() => setPage(index)} aria-label={`Page ${index + 1}`} aria-current={index === page ? 'page' : undefined} />
                ))}
              </div>
              <button className="button button-secondary" type="button" onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))} disabled={page === pageCount - 1}>
                Suivante <ChevronRight size={17} aria-hidden="true" />
              </button>
            </footer>
          </section>
        </div>
      )}
    </PreviewContext.Provider>
  )
}
