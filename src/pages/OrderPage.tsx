import { useMemo, useState, type FormEvent } from 'react'
import { ArrowRight, BookOpen, Check, ExternalLink, FileSpreadsheet, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { offers } from '../data/catalogue'
import { createStripeUrl, paymentLinks } from '../config/stripe'
import { usePreview } from '../components/PreviewContext'
import { asset } from '../lib/assets'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function OrderPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('produit')
  const selectedId = offers.some((offer) => offer.id === requested) ? requested! : 'coffret'
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState<{ type: 'error' | 'info'; text: string } | null>(null)
  const { openPreview } = usePreview()
  const selected = offers.find((offer) => offer.id === selectedId) ?? offers[4]
  const configured = Boolean(paymentLinks[selected.id].trim())

  const mailto = useMemo(() => `mailto:boubker@samasolutions.fr?subject=${encodeURIComponent(`Disponibilité — ${selected.name}`)}`, [selected.name])

  function selectOffer(id: string) {
    setSearchParams({ produit: id })
    setFeedback(null)
  }

  function previewOffer(id: string) {
    const slug = id === 'coffret' ? 'livre' : id
    const offer = offers.find((item) => item.id === id)
    openPreview({ slug, title: offer?.name ?? 'Aperçu SAMA Solutions' })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanEmail = email.trim()
    if (!emailPattern.test(cleanEmail)) {
      setFeedback({ type: 'error', text: 'Saisissez une adresse e-mail valide, par exemple nom@entreprise.fr.' })
      return
    }
    try {
      const url = createStripeUrl(selected.id, cleanEmail)
      if (!url) {
        setFeedback({ type: 'info', text: 'Le paiement en ligne de cette offre n’est pas encore connecté. Aucune commande ni aucun paiement n’a été créé. Vous pouvez contacter SAMA Solutions pour connaître la disponibilité.' })
        return
      }
      window.location.assign(url)
    } catch (error) {
      setFeedback({ type: 'error', text: error instanceof Error ? error.message : 'Le lien de paiement ne peut pas être ouvert.' })
    }
  }

  return (
    <>
      <section className="order-hero"><div className="wrap narrow-heading"><p className="eyebrow">Commande · Livre et boîtes à outils</p><h1>Choisissez votre ressource. Vérifiez son contenu avant de payer.</h1><p>Les aperçus sont publics. Les documents complets restent séparés du site et sont livrés après confirmation de la commande selon le processus mis en place par SAMA Solutions.</p></div></section>

      <section className="section section-tinted order-section">
        <div className="wrap offer-grid" aria-label="Choisir une offre">
          {offers.map((offer) => <article key={offer.id} className={`offer-card ${selected.id === offer.id ? 'selected' : ''}`}>
            <button className="offer-cover" type="button" onClick={() => previewOffer(offer.id)} aria-label={`Voir l’aperçu — ${offer.name}`}><span className="flag">Aperçu</span><img src={asset(offer.cover)} alt={`Couverture — ${offer.name}`} /><span className="offer-preview-hint"><BookOpen size={16} aria-hidden="true" /> Feuilleter</span></button>
            <div className="offer-card-body"><p className="eyebrow">{offer.formats}</p><h2>{offer.shortName}</h2><p>{offer.description}</p><ul>{offer.details.map((detail) => <li key={detail}><Check size={15} aria-hidden="true" />{detail}</li>)}</ul><button type="button" className={selected.id === offer.id ? 'button button-selected' : 'button button-secondary'} onClick={() => selectOffer(offer.id)} aria-pressed={selected.id === offer.id}>{selected.id === offer.id ? <><Check size={17} aria-hidden="true" /> Offre sélectionnée</> : <>Sélectionner <ArrowRight size={17} aria-hidden="true" /></>}</button></div>
          </article>)}
        </div>

        <div className="wrap checkout-grid" id="finaliser">
          <section className="checkout-summary" aria-labelledby="summary-title">
            <p className="eyebrow">Votre sélection</p><h2 id="summary-title">{selected.name}</h2><p>{selected.description}</p>
            <div className="checkout-tags"><span>{selected.formats}</span>{selected.details.map((detail) => <span key={detail}>{detail}</span>)}</div>
            <div className="selected-previews"><h3>Aperçus disponibles</h3>{selected.id === 'coffret' ? <div className="preview-link-grid"><button type="button" onClick={() => openPreview({ slug: 'livre', title: 'Infrastructure SI — Livre approfondi' })}><BookOpen size={16} aria-hidden="true" /> Livre</button>{['decideurs', 'managers', 'equipe-it'].map((slug) => <div className="preview-pair" key={slug}><button type="button" onClick={() => openPreview({ slug, title: `Guide — ${slug}` })}><BookOpen size={16} aria-hidden="true" /> Guide {slug === 'equipe-it' ? 'IT' : slug}</button><button type="button" onClick={() => openPreview({ slug, kind: 'classeur', title: `Classeur — ${slug}` })} aria-label={`Aperçu du classeur ${slug}`}><FileSpreadsheet size={16} aria-hidden="true" /> Excel</button></div>)}</div> : <div className="preview-link-grid"><button type="button" onClick={() => previewOffer(selected.id)}><BookOpen size={16} aria-hidden="true" /> Guide</button>{selected.id !== 'livre' && <button type="button" onClick={() => openPreview({ slug: selected.id, kind: 'classeur', title: `${selected.name} — Classeur Excel` })}><FileSpreadsheet size={16} aria-hidden="true" /> Classeur Excel</button>}</div>}</div>
            <p className="price-note">Le tarif et les conditions de paiement seront affichés sur la page Stripe lorsque l’offre sera activée. Aucun tarif n’est affiché ici tant qu’il n’est pas configuré.</p>
          </section>

          <form className="checkout-form" onSubmit={submit} noValidate>
            <div><p className="eyebrow">Finaliser</p><h2>Votre e-mail de commande</h2><p>Utilisez une adresse valide : elle servira à identifier la commande et à organiser la livraison des fichiers.</p></div>
            <label htmlFor="order-email">Adresse e-mail <span aria-hidden="true">*</span></label>
            <div className="email-field"><Mail size={19} aria-hidden="true" /><input id="order-email" name="email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(event) => { setEmail(event.target.value); setFeedback(null) }} placeholder="nom@entreprise.fr" required aria-describedby="email-help order-feedback" aria-invalid={feedback?.type === 'error'} /></div>
            <p id="email-help" className="field-help">L’adresse n’est ni enregistrée par cette interface ni transmise tant que vous ne poursuivez pas vers un lien Stripe configuré.</p>
            {feedback && <div id="order-feedback" className={`form-feedback ${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}><p>{feedback.text}</p>{feedback.type === 'info' && <a className="text-link" href={mailto}>Contacter SAMA Solutions <ArrowRight size={15} aria-hidden="true" /></a>}</div>}
            {!feedback && <span id="order-feedback" className="sr-only" />}
            <button className="button checkout-button" type="submit">{configured ? <><LockKeyhole size={18} aria-hidden="true" /> Continuer vers Stripe</> : <>Vérifier la disponibilité <ArrowRight size={18} aria-hidden="true" /></>}</button>
            <p className={`payment-state ${configured ? 'ready' : ''}`}><span aria-hidden="true" />{configured ? 'Paiement Stripe configuré pour cette offre.' : 'Paiement en ligne à connecter — aucune transaction ne sera déclenchée.'}</p>
            <div className="payment-reassurance"><p><ShieldCheck size={17} aria-hidden="true" /> Après activation, Stripe héberge la saisie du paiement et des données de carte.</p><p><ExternalLink size={17} aria-hidden="true" /> Le retour sur cette interface ne constitue pas, à lui seul, une preuve de paiement.</p></div>
          </form>
        </div>
      </section>

      <section className="section"><div className="wrap order-steps"><article><span>01</span><h2>Choisir et vérifier</h2><p>Sélectionnez une offre et consultez ses extraits marqués « Aperçu ».</p></article><article><span>02</span><h2>Payer sur Stripe</h2><p>Après configuration, votre e-mail est transmis au Payment Link et le paiement s’effectue chez Stripe.</p></article><article><span>03</span><h2>Confirmer et livrer</h2><p>La confirmation de paiement doit être vérifiée côté Stripe. La livraison est manuelle au départ ou automatisée par un webhook à mettre en place.</p></article></div></section>
      <section className="contact-band"><div className="wrap contact-band-inner"><div><p className="eyebrow">Une question avant de choisir ?</p><h2>Échangez directement avec SAMA Solutions.</h2></div><div className="button-row"><a className="button" href="https://calendly.com/benycom/boubker" target="_blank" rel="noreferrer">Prendre rendez-vous</a><Link className="button button-secondary" to="/outils">Revoir les 36 outils</Link></div></div></section>
    </>
  )
}
