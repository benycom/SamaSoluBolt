import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router'
import { asset } from '../lib/assets'

const navigation = [
  { to: '/livre', label: 'Le livre' },
  { to: '/outils', label: 'Les 36 outils' },
  { to: '/methode', label: 'La méthode' },
  { to: '/commande', label: 'Commander' },
]

export function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => {
        document.querySelector(location.hash)?.scrollIntoView()
      }, 0)
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [location.pathname, location.hash])

  return (
    <div className="site-shell">
      <button className="skip-link" type="button" onClick={() => { const main = document.getElementById('contenu'); main?.focus(); main?.scrollIntoView() }}>Aller au contenu</button>
      <div className="utility-bar">
        <div className="wrap utility-inner">
          <span>Ressources professionnelles pour PME et startups</span>
          <a href="https://samasolutions.fr">samasolutions.fr <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="brand" aria-label="SAMA Solutions — accueil des ressources SI" onClick={() => setMenuOpen(false)}>
            <img src={asset('brand/logo-sama.png')} alt="SAMA Solutions — Human First, Technology Second" />
          </Link>
          <nav className="desktop-nav" aria-label="Navigation principale">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <a className="button button-small header-cta" href="https://calendly.com/benycom/boubker" target="_blank" rel="noreferrer">
            Prendre rendez-vous <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="menu-mobile" className="mobile-nav" aria-label="Navigation mobile" onClick={() => setMenuOpen(false)}>
            {navigation.map((item) => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}
            <a href="https://calendly.com/benycom/boubker" target="_blank" rel="noreferrer">Prendre rendez-vous</a>
          </nav>
        )}
      </header>
      <main id="contenu" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <img className="footer-logo" src={asset('brand/logo-sama.png')} alt="SAMA Solutions" />
            <p>Des ressources pour relier les décisions, l’organisation et l’exécution technique.</p>
          </div>
          <div>
            <p className="footer-title">Explorer</p>
            <Link to="/livre">Le livre</Link>
            <Link to="/outils">Catalogue des outils</Link>
            <Link to="/commande">Voir les offres</Link>
          </div>
          <div>
            <p className="footer-title">Échanger</p>
            <a href="mailto:boubker@samasolutions.fr">boubker@samasolutions.fr</a>
            <a href="https://www.linkedin.com/in/benaissa-boubker/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://calendly.com/benycom/boubker" target="_blank" rel="noreferrer">Planifier un échange</a>
          </div>
          <div>
            <p className="footer-title">Informations</p>
            <Link to="/confidentialite">Confidentialité</Link>
            <Link to="/retour-commande">Après une commande</Link>
            <span>Paiement hébergé par Stripe après configuration.</span>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} SAMA Solutions</span>
          <span>Les exemples chiffrés des documents sont fictifs et identifiés.</span>
        </div>
      </footer>
    </div>
  )
}
