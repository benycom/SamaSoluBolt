import { ArrowRight, BookOpen, Check, FileSpreadsheet, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { bookParts, kits } from '../data/catalogue'
import { KitCard } from '../components/KitCard'
import { usePreview } from '../components/PreviewContext'
import { asset } from '../lib/assets'

export default function Home() {
  const { openPreview } = usePreview()
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Infrastructure SI · PME et startups</p>
            <h1>De la décision<br />à la <em>preuve.</em></h1>
            <p className="hero-lead">Un livre pour comprendre. Trois boîtes à outils pour arbitrer, organiser et exécuter. Un même référentiel pour suivre les responsables, les échéances et les résultats.</p>
            <div className="button-row">
              <Link className="button" to="/outils">Explorer les 36 outils <ArrowRight size={18} aria-hidden="true" /></Link>
              <button className="button button-secondary" type="button" onClick={() => openPreview({ slug: 'livre', title: 'Infrastructure SI — Livre approfondi' })}>
                <BookOpen size={18} aria-hidden="true" /> Feuilleter le livre
              </button>
            </div>
            <p className="hero-note"><ShieldCheck size={17} aria-hidden="true" /> Aucun secret ne doit être saisi dans les tableurs ou les exemples.</p>
          </div>
          <div className="hero-visual">
            <div className="hero-book">
              <span className="flag">Aperçu</span>
              <img src={asset('apercus/livre-couverture.webp')} alt="Couverture du livre Infrastructure SI, guide approfondi pour PME et startups" />
            </div>
            <div className="hero-caption">
              <span>Le guide approfondi</span>
              <strong>125 pages · 45 schémas</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="proof-strip" aria-label="Contenu du coffret">
        <div className="wrap stats-grid">
          <div><strong>6</strong><span>parties pour structurer la démarche</span></div>
          <div><strong>36</strong><span>fiches pratiques reliées aux tableurs</span></div>
          <div><strong>12</strong><span>parcours pour partir d’une situation</span></div>
          <div><strong>3</strong><span>niveaux : direction, management, IT</span></div>
        </div>
      </section>

      <section className="section" id="livre">
        <div className="wrap split-heading">
          <div>
            <p className="eyebrow">Le socle commun</p>
            <h2>Un guide pour relier les sujets techniques aux décisions de l’entreprise.</h2>
          </div>
          <div className="section-intro">
            <p>Le livre ne part pas d’une solution à installer. Il part des services rendus, des impacts, des responsabilités et des choix à documenter.</p>
            <Link className="text-link" to="/livre">Lire le résumé détaillé <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="wrap parts-list">
          {bookParts.map((part) => (
            <article key={part.number} className="part-row">
              <span className="part-number">{part.number}</span>
              <div><p className="eyebrow">{part.chapters}</p><h3>{part.title}</h3></div>
              <p>{part.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tinted" id="boites">
        <div className="wrap split-heading">
          <div>
            <p className="eyebrow">Trois points de vue, une même continuité</p>
            <h2>Chacun sa boîte. Tous le même langage de suivi.</h2>
          </div>
          <p className="section-intro">Les fiches ne se contentent pas d’expliquer : elles précisent quand agir, qui réunir, quelles preuves conserver et comment clôturer.</p>
        </div>
        <div className="wrap kit-grid">
          {kits.map((kit, index) => <KitCard key={kit.key} kit={kit} index={index} />)}
        </div>
      </section>

      <section className="section">
        <div className="wrap method-feature">
          <div className="method-statement">
            <p className="eyebrow">La méthode SAMA</p>
            <h2>Une fiche n’est utile que si elle aide à faire, vérifier et transmettre.</h2>
            <p>Chaque outil suit une structure commune et renvoie à un onglet Excel précis. Les exemples servent à comprendre, puis se remplacent par vos propres données.</p>
            <Link className="button" to="/methode">Découvrir la méthode <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="method-steps">
            <article><span>01</span><div><h3>Préparer</h3><p>Réunir les bonnes sources, le responsable et les participants.</p></div></article>
            <article><span>02</span><div><h3>Exécuter</h3><p>Suivre des étapes courtes, adapter les conventions et expliciter les arbitrages.</p></div></article>
            <article><span>03</span><div><h3>Prouver</h3><p>Conserver un résultat daté et consultable, sans mot de passe ni clé privée.</p></div></article>
            <article><span>04</span><div><h3>Revoir</h3><p>Suivre les indicateurs, les exceptions et la prochaine décision.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap bundle-grid">
          <div>
            <p className="eyebrow">Le coffret complet</p>
            <h2>Relier la direction, les managers et l’équipe IT dans un même système de travail.</h2>
            <p>Le livre, les trois guides modifiables, leurs PDF et les trois classeurs Excel : 11 fichiers pour passer du diagnostic au suivi opérationnel.</p>
          </div>
          <div className="bundle-panel">
            <ul className="check-list">
              <li><Check size={18} aria-hidden="true" /> 125 pages de guide approfondi</li>
              <li><Check size={18} aria-hidden="true" /> 36 fiches et 12 parcours par situation</li>
              <li><Check size={18} aria-hidden="true" /> 221 formules et 6 graphiques déjà intégrés</li>
              <li><Check size={18} aria-hidden="true" /> Exemples fictifs à remplacer avant usage réel</li>
            </ul>
            <Link className="button button-orange" to="/commande?produit=coffret">Choisir le coffret <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link className="text-link light" to="/commande">Comparer toutes les offres</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow">Questions fréquentes</p>
            <h2>Avant de choisir.</h2>
            <p>Besoin de situer les ressources dans votre contexte ?</p>
            <a className="text-link" href="https://calendly.com/benycom/boubker" target="_blank" rel="noreferrer">Planifier un échange <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="faq-list">
            <details><summary>Que contient chaque boîte à outils ?</summary><p>Un guide Word modifiable, le même guide en PDF de 37 pages et un classeur Excel. Vous y trouvez 12 fiches, 3 schémas, 4 parcours, des méthodes d’appui et un glossaire SI.</p></details>
            <details><summary>Les classeurs sont-ils déjà remplis ?</summary><p>Ils contiennent des exemples fictifs identifiés, des listes de saisie, des formules et un tableau de bord. Remplacez ou supprimez les exemples avant utilisation réelle.</p></details>
            <details><summary>Puis-je consulter les documents avant l’achat ?</summary><p>Oui. Les boutons « Aperçu » ouvrent de véritables extraits marqués des guides et des classeurs. Les fichiers complets ne sont pas publiés sur le site.</p></details>
            <details><summary>Comment fonctionne le paiement ?</summary><p>Après configuration des Payment Links, la page de commande transmet votre e-mail à Stripe et vous redirige vers sa page hébergée. Aucune donnée de carte ne transite par cette interface.</p></details>
          </div>
        </div>
      </section>

      <section className="contact-band">
        <div className="wrap contact-band-inner">
          <div><p className="eyebrow">Un besoin spécifique ?</p><h2>Parlons de votre contexte SI.</h2></div>
          <div className="button-row">
            <a className="button" href="https://calendly.com/benycom/boubker" target="_blank" rel="noreferrer">Prendre rendez-vous</a>
            <a className="button button-secondary" href="mailto:boubker@samasolutions.fr"><FileSpreadsheet size={18} aria-hidden="true" /> Écrire à SAMA</a>
          </div>
        </div>
      </section>
    </>
  )
}
