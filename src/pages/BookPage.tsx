import { ArrowRight, BookOpen, FileText, PencilRuler } from 'lucide-react'
import { Link } from 'react-router'
import { bookAnnexes, bookParts } from '../data/catalogue'
import { usePreview } from '../components/PreviewContext'
import { asset } from '../lib/assets'

export default function BookPage() {
  const { openPreview } = usePreview()
  const preview = () => openPreview({ slug: 'livre', title: 'Infrastructure SI — Livre approfondi' })
  return (
    <>
      <section className="product-hero">
        <div className="wrap product-hero-grid">
          <div className="product-cover">
            <span className="flag">Aperçu</span>
            <img src={asset('apercus/livre-couverture.webp')} alt="Couverture du livre Infrastructure SI" />
          </div>
          <div>
            <p className="eyebrow">Livre approfondi · Word et PDF</p>
            <h1>Infrastructure SI</h1>
            <p className="product-subtitle">Concevoir, sécuriser et piloter un système d’information résilient.</p>
            <p className="product-lead">Un guide de fond pour transformer les sujets d’infrastructure en décisions lisibles : services, risques, architecture, sécurité, continuité, migration, contrats, coûts et pilotage.</p>
            <div className="tag-row"><span>125 pages PDF</span><span>15 chapitres</span><span>45 schémas</span><span>32 sources</span></div>
            <div className="button-row">
              <button className="button" type="button" onClick={preview}><BookOpen size={18} aria-hidden="true" /> Feuilleter l’extrait</button>
              <Link className="button button-secondary" to="/commande?produit=livre">Commander le livre <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap document-formats">
          <article><FileText aria-hidden="true" /><div><p className="eyebrow">Lecture et impression</p><h2>Le PDF de 125 pages</h2><p>Sommaire cliquable, pagination stable, schémas intégrés et références en fin d’ouvrage.</p></div></article>
          <article><PencilRuler aria-hidden="true" /><div><p className="eyebrow">Adaptation interne</p><h2>Le document Word</h2><p>Une version modifiable pour ajouter vos décisions, vos exemples internes ou vos propres annexes.</p></div></article>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="wrap narrow-heading"><p className="eyebrow">Résumé du guide</p><h2>Six parties pour aller du constat au pilotage.</h2><p>Le fil directeur reste constant : partir des usages, expliciter les hypothèses, tester ce qui doit fonctionner et conserver les preuves utiles.</p></div>
        <div className="wrap book-part-grid">
          {bookParts.map((part) => (
            <article key={part.number}>
              <span className="large-index">{part.number}</span>
              <p className="eyebrow">{part.chapters}</p>
              <h3>{part.title}</h3>
              <p>{part.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap annex-grid">
          <div><p className="eyebrow">Pour passer à l’action</p><h2>Cinq annexes directement exploitables.</h2><p>Elles prolongent le guide avec des trames à adapter, sans présenter leurs seuils ou leurs délais comme des normes universelles.</p></div>
          <ol className="annex-list">
            {bookAnnexes.map(([id, title]) => <li key={id}><span>{id}</span><strong>{title}</strong></li>)}
          </ol>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap reading-grid">
          <div><p className="eyebrow">Dans l’extrait public</p><h2>Huit pages pour juger le fond et la forme.</h2></div>
          <div>
            <p>Couverture, sommaire, synthèse de direction, plan 30 / 60 / 90 jours, auto-diagnostic, début du chapitre 1, schéma et première annexe.</p>
            <div className="button-row">
              <button className="button button-orange" type="button" onClick={preview}>Ouvrir l’aperçu</button>
              <a className="text-link light" href={asset('apercus/livre/guide-apercu.pdf')} target="_blank" rel="noreferrer">Ouvrir le PDF d’extrait <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
