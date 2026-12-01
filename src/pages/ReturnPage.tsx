import { ArrowRight, CheckCircle2, Mail } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'

export default function ReturnPage() {
  const [searchParams] = useSearchParams()
  const hasSessionReference = Boolean(searchParams.get('session_id'))
  return (
    <section className="simple-page"><div className="wrap simple-page-card"><CheckCircle2 aria-hidden="true" /><p className="eyebrow">Retour après commande</p><h1>Votre navigateur est revenu vers SAMA Solutions.</h1><p>{hasSessionReference ? 'Une référence de session est présente dans l’URL. ' : ''}Cette page statique ne vérifie pas le statut du paiement auprès de Stripe. Elle ne peut donc pas confirmer une transaction ni déclencher la livraison des documents.</p><div className="info-panel"><h2>Que faire maintenant ?</h2><ul><li>Consultez la confirmation envoyée par Stripe si le paiement a été mené à son terme.</li><li>Si vous avez une question, écrivez à SAMA Solutions en reprenant l’adresse e-mail utilisée pour la commande.</li><li>La livraison automatique nécessite une vérification serveur et un webhook Stripe ; elle n’est pas simulée par cette page.</li></ul></div><div className="button-row"><a className="button" href="mailto:boubker@samasolutions.fr?subject=Suivi%20de%20commande%20Infrastructure%20SI"><Mail size={18} aria-hidden="true" /> Contacter SAMA Solutions</a><Link className="button button-secondary" to="/">Retour à l’accueil <ArrowRight size={18} aria-hidden="true" /></Link></div></div></section>
  )
}
