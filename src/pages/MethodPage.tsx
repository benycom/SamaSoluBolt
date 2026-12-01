import { ArrowRight, Check, Eye, FileCheck2, LockKeyhole, RefreshCw, Users } from 'lucide-react'
import { Link } from 'react-router'
import { kits } from '../data/catalogue'

const commonSteps = [
  ['Déclencher', 'Une situation, une échéance ou un risque explique pourquoi la fiche est ouverte.'],
  ['Préparer', 'Les sources, le responsable, les participants et la durée sont explicités avant de commencer.'],
  ['Exécuter', 'Un déroulé court aide à produire un résultat, documenter les arbitrages et relever les exceptions.'],
  ['Prouver', 'Les livrables et preuves attendus sont datés, consultables et rattachés à un responsable.'],
  ['Revoir', 'Les indicateurs et contrôles de clôture préparent la prochaine décision ou la prochaine revue.'],
]

export default function MethodPage() {
  return (
    <>
      <section className="catalog-hero method-hero">
        <div className="wrap split-heading">
          <div><p className="eyebrow">La méthode SAMA</p><h1>Transformer une fiche en travail suivi, puis en preuve.</h1></div>
          <div className="section-intro"><p>Le livre apporte le raisonnement. Les boîtes structurent l’action. Les classeurs gardent la trace des décisions, des responsables et des résultats.</p><Link className="text-link" to="/outils">Choisir un outil <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap method-anatomy">
          <div className="method-anatomy-intro"><p className="eyebrow">Une structure commune</p><h2>Le même squelette, quel que soit le niveau de responsabilité.</h2><p>Cette continuité permet à un décideur, un manager et un technicien de se transmettre un sujet sans reconstruire le contexte à chaque fois.</p></div>
          <ol className="anatomy-list">
            {commonSteps.map(([title, text], index) => <li key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="wrap split-heading"><div><p className="eyebrow">Déploiement progressif</p><h2>30 / 60 / 90 jours pour installer des réflexes, pas une usine à gaz.</h2></div><p className="section-intro">Les périodes sont des repères à adapter au contexte. Chaque boîte propose son propre enchaînement et quatre parcours supplémentaires par situation.</p></div>
        <div className="wrap deployment-grid">
          {kits.map((kit) => <article key={kit.key} className={`deployment-column kit-${kit.key}`}><p className="eyebrow">{kit.key === 'it' ? 'Équipe IT' : kit.key === 'managers' ? 'Managers' : 'Décideurs'}</p><h3>{kit.subtitle}</h3>{kit.deployment.map(([period, text]) => <div className="deployment-row" key={period}><strong>{period}</strong><p>{text}</p></div>)}<Link className="text-link" to={`/boites/${kit.key === 'it' ? 'equipe-it' : kit.key}`}>Voir les parcours <ArrowRight size={15} aria-hidden="true" /></Link></article>)}
        </div>
      </section>

      <section className="section">
        <div className="wrap principles-grid">
          <article><FileCheck2 aria-hidden="true" /><p className="eyebrow">Preuve utile</p><h2>Un résultat consultable vaut mieux qu’une affirmation.</h2><p>Une capture datée, un compte rendu de test, une décision validée ou un registre à jour doit permettre à un tiers de comprendre ce qui a été fait et ce qui reste ouvert.</p></article>
          <article><Users aria-hidden="true" /><p className="eyebrow">Responsabilité</p><h2>Un responsable, des contributeurs, un validateur.</h2><p>Les rôles sont adaptés à la taille de l’organisation. Une même personne peut tenir plusieurs rôles, mais la validation et les limites de délégation restent explicites.</p></article>
          <article><RefreshCw aria-hidden="true" /><p className="eyebrow">Clôture et revue</p><h2>Terminer ne signifie pas seulement « fait ».</h2><p>La clôture vérifie le résultat, les preuves, les exceptions et la prochaine échéance. Les seuils proposés sont des conventions internes à ajuster.</p></article>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap security-method-grid">
          <div><LockKeyhole aria-hidden="true" /><p className="eyebrow">Règle de sécurité permanente</p><h2>Documenter sans exposer les secrets.</h2></div>
          <div><p>Les secrets ne doivent pas être recopiés dans les exemples, les schémas ou la documentation ordinaire.</p><ul className="check-list"><li><Check size={18} aria-hidden="true" /> Ne saisir aucun mot de passe, jeton, clé privée ou secret dans les tableurs et formulaires.</li><li><Check size={18} aria-hidden="true" /> Utiliser une référence vers le coffre de secrets ou le responsable habilité, sans reproduire la valeur.</li><li><Check size={18} aria-hidden="true" /> Remplacer les exemples fictifs identifiés « EXEMPLE » avant un usage réel.</li></ul></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap support-methods"><div><p className="eyebrow">Méthodes d’appui</p><h2>Juste ce qu’il faut pour débloquer le travail.</h2><p>Effort / impact, OKR / SMART, RACI allégé, QQOQCCP / 5W2H, 5 Pourquoi, Ishikawa, PDCA, Pareto et Kanban sont mobilisés au service d’un outil SI précis.</p></div><div className="method-use-list">{kits.flatMap((kit) => kit.methods).filter((method, index, list) => list.findIndex((item) => item.name === method.name) === index).map((method) => <details key={method.name}><summary>{method.name}<span>{method.tools}</span></summary><p>{method.description}</p></details>)}</div></div>
      </section>

      <section className="contact-band"><div className="wrap contact-band-inner"><div><p className="eyebrow">Passer de la méthode à la pratique</p><h2>Commencez par une situation concrète.</h2></div><div className="button-row"><Link className="button" to="/outils">Explorer les outils <ArrowRight size={18} aria-hidden="true" /></Link><Link className="button button-secondary" to="/livre"><Eye size={18} aria-hidden="true" /> Revoir le guide</Link></div></div></section>
    </>
  )
}
