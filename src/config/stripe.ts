import type { Offer } from '../data/catalogue'

/**
 * Coller ici uniquement les URL publiques des Payment Links Stripe.
 * Aucune clé secrète Stripe ne doit être ajoutée à ce projet.
 */
export const paymentLinks: Record<Offer['id'], string> = {
  livre: '',
  decideurs: '',
  managers: '',
  'equipe-it': '',
  coffret: '',
}

export function createStripeUrl(offerId: Offer['id'], email: string) {
  const paymentLink = paymentLinks[offerId].trim()
  if (!paymentLink) return null

  const url = new URL(paymentLink)
  if (url.protocol !== 'https:' || url.hostname !== 'buy.stripe.com') {
    throw new Error('Le lien de paiement configuré n’est pas un Payment Link Stripe valide.')
  }
  url.searchParams.set('locked_prefilled_email', email)
  url.searchParams.set('locale', 'fr')
  return url.toString()
}
