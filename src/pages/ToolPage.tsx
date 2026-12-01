import { ArrowLeft, ArrowRight, BookOpen, Check, Clock3, Users } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { findTool, kitSlugs } from '../data/catalogue'
import { usePreview } from '../components/PreviewContext'

export default function ToolPage() {
  const { id } = useParams()
  const result = findTool(id)
  const { openPreview } = usePreview()
  if (!result) return <Navigate to="/outils" replace />
  const { tool, kit } = result
  const slug = kitSlugs[kit.key]

  return (
    <>
      <section className={`tool-hero kit-${kit.key}`}>
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link to="/outils"><ArrowLeft size={15} aria-hidden="true" /> Tous les outils</Link><span>/</span><Link to={`/boites/${slug}`}>{kit.title}</Link><span>/</span><span>{tool.id}</span></nav>
          <div className="tool-hero-grid">
            <div>
              <p className="eyebrow">Outil {tool.id} · {tool.level}</p>
              <h1>{tool.title}</h1>
              <p className="product-lead">{tool.purpose}</p>
            </div>
            <div className="tool-quickfacts">
              <div><Clock3 aria-hidden="true" /><span>Durée indicative<strong>{tool.duration}</strong></span></div>
              <div><Users aria-hidden="true" /><span>Responsable<strong>{tool.owner}</strong></span></div>
              <div><BookOpen aria-hidden="true" /><span>Dans le livre<strong>{tool.chapter}</strong></span></div>
            </div>
          </div>
          <div className="button-row">
            <button className="button" type="button" onClick={() => openPreview({ slug, title: kit.title })}>Voir l’extrait de la boîte <ArrowRight size={17} aria-hidden="true" /></button>
            <Link className="button button-secondary" to={`/commande?produit=${slug}`}>Obtenir les 12 outils</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap tool-content-grid">
          <div className="tool-main-content">
            <article className="content-block trigger-block"><p className="eyebrow">Quand l’utiliser</p><h2>Le bon déclencheur</h2><p>{tool.trigger}</p></article>
            <article className="content-block"><p className="eyebrow">1. Préparer</p><h2>Les éléments à réunir</h2><ul className="check-list">{tool.inputs.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul><p className="participants"><strong>Participants :</strong> {tool.participants}</p></article>
            <article className="content-block"><p className="eyebrow">2. Exécuter</p><h2>Le déroulé en {tool.steps.length} étapes</h2><ol className="numbered-steps">{tool.steps.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>)}</ol></article>
            <article className="content-block"><p className="eyebrow">3. Produire et conserver</p><h2>Résultats et preuves attendus</h2><div className="two-list-grid"><div><h3>Résultats</h3><ul>{tool.outputs.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h3>Preuves</h3><ul>{tool.evidence.map((item) => <li key={item}>{item}</li>)}</ul></div></div></article>
            <article className="content-block"><p className="eyebrow">4. Suivre et décider</p><h2>Des indicateurs reliés à une action</h2><ul className="kpi-list">{tool.kpis.map((item) => <li key={item}>{item}</li>)}</ul><p className="frequency"><strong>Fréquence proposée :</strong> {tool.frequency}</p></article>
            <article className="content-block"><p className="eyebrow">Le modèle de travail</p><h2>Ce que la fiche aide à documenter</h2><div className="template-table">{tool.template.map(([label, description]) => <div key={label}><strong>{label}</strong><p>{description}</p></div>)}</div><p className="sheet-note">Onglet Excel associé : <strong>{tool.sheet}</strong></p></article>
            <article className="content-block"><p className="eyebrow">5. Vérifier la clôture</p><h2>Trois contrôles avant de considérer le travail terminé</h2><ul className="check-list">{tool.checks.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul></article>
          </div>
          <aside className="tool-aside">
            <div className="aside-block warning-block"><p className="eyebrow">Erreurs fréquentes</p><h2>À éviter</h2><ul>{tool.mistakes.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="aside-block example-block"><p className="eyebrow">Exemple pédagogique fictif</p><p>{tool.example}</p><small>À remplacer par votre contexte. Ne saisissez aucun secret dans les documents ou tableurs.</small></div>
            <div className="aside-block"><p className="eyebrow">Outils associés</p><h2>Poursuivre le parcours</h2><div className="related-list">{tool.related.map((relatedId) => {
              const related = findTool(relatedId)
              return related ? <Link key={relatedId} to={`/outils/${relatedId}`}><span>{relatedId}</span>{related.tool.title}<ArrowRight size={15} aria-hidden="true" /></Link> : null
            })}</div></div>
          </aside>
        </div>
      </section>
    </>
  )
}
