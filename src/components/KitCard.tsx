import { ArrowRight, Eye } from 'lucide-react'
import { Link } from 'react-router'
import type { Kit } from '../data/catalogue'
import { kitSlugs } from '../data/catalogue'
import { usePreview } from './PreviewContext'
import { asset } from '../lib/assets'

export function KitCard({ kit, index }: { kit: Kit; index: number }) {
  const { openPreview } = usePreview()
  const slug = kitSlugs[kit.key]
  return (
    <article className={`kit-card kit-${kit.key}`}>
      <Link className="kit-cover-link" to={`/boites/${slug}`} aria-label={`Découvrir ${kit.title}`}>
        <span className="kit-index">0{index + 1}</span>
        <div className="cover-frame">
          <span className="flag">Aperçu</span>
          <img src={asset(`apercus/${slug}-couverture.webp`)} alt={`Couverture — ${kit.title}`} />
        </div>
      </Link>
      <div className="kit-card-body">
        <p className="eyebrow">{kit.audience}</p>
        <h3><Link to={`/boites/${slug}`}>{kit.title}</Link></h3>
        <p className="kit-subtitle">{kit.subtitle}</p>
        <p>{kit.intro}</p>
        <ul className="check-list compact">
          <li>12 fiches pratiques et 3 schémas</li>
          <li>4 parcours par situation</li>
          <li>Guide Word / PDF et classeur Excel</li>
        </ul>
        <div className="card-actions">
          <Link className="text-link" to={`/boites/${slug}`}>Voir la boîte <ArrowRight size={16} aria-hidden="true" /></Link>
          <button className="text-link button-reset" type="button" onClick={() => openPreview({ slug, title: kit.title })}>
            <Eye size={16} aria-hidden="true" /> Aperçu
          </button>
        </div>
      </div>
    </article>
  )
}
