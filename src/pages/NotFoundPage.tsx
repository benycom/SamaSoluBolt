import { ArrowLeft, Search } from 'lucide-react'
import { Link } from 'react-router'

export default function NotFoundPage() {
  return <section className="simple-page"><div className="wrap simple-page-card not-found"><p className="error-code">404</p><p className="eyebrow">Page introuvable</p><h1>Cette ressource n’existe pas à cette adresse.</h1><p>Le lien est peut-être incomplet ou la page a été déplacée. Le catalogue permet de retrouver chacun des 36 outils.</p><div className="button-row"><Link className="button" to="/outils"><Search size={18} aria-hidden="true" /> Rechercher un outil</Link><Link className="button button-secondary" to="/"><ArrowLeft size={18} aria-hidden="true" /> Retour à l’accueil</Link></div></div></section>
}
