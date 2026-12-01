import { ArrowRight, BookOpen, FileSpreadsheet, FileText, PencilRuler } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { kitBySlug, kitSlugs, offers } from '../data/catalogue'
import { usePreview } from '../components/PreviewContext'
import { asset } from '../lib/assets'

export default function KitPage() {
  const { slug } = useParams()
  const kit = kitBySlug(slug)
  const { openPreview } = usePreview()
  if (!kit) return <Navigate to="/outils" replace />
  const currentSlug = kitSlugs[kit.key]
  const offerId = currentSlug as 'decideurs' | 'managers' | 'equipe-it'
  const offer = offers.find((item) => item.id === offerId)!

  return (
    <>
      <section className={`product-hero kit-${kit.key}`}>
        <div className="wrap product-hero-grid">
          <div className="product-cover">
            <span className="flag">Aperçu</span>
            <img src={asset(`apercus/${currentSlug}-couverture.webp`)} alt={`Couverture — ${kit.title}`} />
          </div>
          <div>
            <p className="eyebrow">{kit.audience}</p>
            <h1>{kit.title}</h1>
            <p className="product-subtitle">{kit.subtitle}</p>
            <p className="product-lead">{kit.intro}</p>
            <div className="tag-row"><span>12 outils</span><span>3 schémas</span><span>4 parcours</span><span>37 pages PDF</span></div>
            <div className="button-row">
              <button className="button" type="button" onClick={() => openPreview({ slug: currentSlug, title: kit.title })}><BookOpen size={18} aria-hidden="true" /> Voir le guide</button>
              <button className="button button-secondary" type="button" onClick={() => openPreview({ slug: currentSlug, kind: 'classeur', title: `${kit.title} — Classeur Excel` })}><FileSpreadsheet size={18} aria-hidden="true" /> Voir le classeur</button>
              <Link className="text-link order-link" to={`/commande?produit=${offer.id}`}>Commander <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap format-three">
          <article><PencilRuler aria-hidden="true" /><h2>Guide Word</h2><p>Pour adapter les fiches, ajouter vos conventions et réutiliser les modèles de travail.</p><span>.docx · modifiable</span></article>
          <article><FileText aria-hidden="true" /><h2>Guide PDF</h2><p>Pour diffuser une version stable avec sommaire cliquable, schémas, méthodes et glossaire.</p><span>.pdf · 37 pages</span></article>
          <article><FileSpreadsheet aria-hidden="true" /><h2>Classeur Excel</h2><p>Pour renseigner les registres, suivre les alertes et consolider le tableau de bord.</p><span>.xlsx · formules intégrées</span></article>
        </div>
      </section>

      <section className="section section-tinted" id="parcours">
        <div className="wrap split-heading">
          <div><p className="eyebrow">Choisir par la situation</p><h2>Quatre enchaînements pour ne pas démarrer par une fiche au hasard.</h2></div>
          <p className="section-intro">Ces parcours complètent le déploiement à 30 / 60 / 90 jours. Ils proposent un ordre de travail, pas une procédure rigide.</p>
        </div>
        <div className="wrap path-grid">
          {kit.paths.map((path, index) => (
            <article key={path.situation}>
              <span className="path-number">0{index + 1}</span>
              <h3>{path.situation}</h3>
              <div className="path-sequence">
                {path.sequence.split(' → ').map((id, toolIndex) => (
                  <span key={id}><Link to={`/outils/${id}`}>{id}</Link>{toolIndex < path.sequence.split(' → ').length - 1 && <ArrowRight size={15} aria-hidden="true" />}</span>
                ))}
              </div>
              <p>{path.outcome}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="outils">
        <div className="wrap split-heading">
          <div><p className="eyebrow">Le catalogue</p><h2>Douze outils expliqués un par un.</h2></div>
          <p className="section-intro">Chaque fiche détaille le déclencheur, les participants, les étapes, les résultats, les preuves, les indicateurs et les erreurs à éviter.</p>
        </div>
        <div className="wrap tool-grid">
          {kit.tools.map((tool) => (
            <article className="tool-card" key={tool.id} id={tool.id}>
              <div className="tool-card-top"><span className="tool-id">{tool.id}</span><span>{tool.level}</span></div>
              <h3><Link to={`/outils/${tool.id}`}>{tool.title}</Link></h3>
              <p>{tool.purpose}</p>
              <div className="tool-meta"><span>{tool.duration}</span><span>Onglet {tool.sheet}</span></div>
              <Link className="text-link" to={`/outils/${tool.id}`}>Découvrir l’outil <ArrowRight size={16} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="wrap support-grid">
          <div>
            <p className="eyebrow">Méthodes d’appui</p>
            <h2>Des aides ciblées, sans transformer la boîte en méthode généraliste.</h2>
            <div className="method-list">
              {kit.methods.map((method) => <details key={method.name}><summary>{method.name}<span>{method.tools}</span></summary><p>{method.description}</p></details>)}
            </div>
          </div>
          <div>
            <p className="eyebrow">Glossaire SI</p>
            <h2>Dix définitions pour parler de la même chose.</h2>
            <dl className="glossary-list">
              {kit.glossary.map((item) => <div key={item.term}><dt>{item.term}</dt><dd>{item.definition}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="contact-band">
        <div className="wrap contact-band-inner">
          <div><p className="eyebrow">{offer.formats}</p><h2>Emportez les 12 outils et leur classeur.</h2></div>
          <Link className="button" to={`/commande?produit=${offer.id}`}>Choisir cette boîte <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
