import raw from './coffret.json'

export type KitKey = 'decideurs' | 'managers' | 'it'
export type PreviewKind = 'guide' | 'classeur'

export interface Tool {
  id: string
  title: string
  purpose: string
  trigger: string
  owner: string
  frequency: string
  inputs: string[]
  steps: string[]
  outputs: string[]
  evidence: string[]
  kpis: string[]
  checks: string[]
  sheet: string
  chapter: string
  template: [string, string][]
  example: string
  level: string
  duration: string
  participants: string
  related: string[]
  mistakes: string[]
}

export interface Kit {
  key: KitKey
  title: string
  subtitle: string
  audience: string
  color: string
  intro: string
  deployment: [string, string][]
  tools: Tool[]
  paths: { situation: string; sequence: string; outcome: string }[]
  methods: { name: string; description: string; tools: string }[]
  glossary: { term: string; definition: string }[]
}

export const kits = raw.kits as Kit[]
export const allTools = kits.flatMap((kit) =>
  kit.tools.map((tool) => ({ tool, kit })),
)

export const kitSlugs: Record<KitKey, string> = {
  decideurs: 'decideurs',
  managers: 'managers',
  it: 'equipe-it',
}

export const kitBySlug = (slug?: string) =>
  kits.find((kit) => kitSlugs[kit.key] === slug)

export const findTool = (id?: string) =>
  allTools.find(({ tool }) => tool.id.toLowerCase() === id?.toLowerCase())

export const bookParts = [
  {
    number: 'I',
    title: 'Comprendre et auditer',
    chapters: 'Chapitres 1 et 2',
    text: 'Partir des irritants métier, mesurer la maturité, cartographier les services et transformer les constats en décisions hiérarchisées.',
  },
  {
    number: 'II',
    title: 'Concevoir l’architecture',
    chapters: 'Chapitres 3 à 6',
    text: 'Arbitrer hébergement, virtualisation, cloud, réseau et postes de travail à partir des usages, des dépendances et de la capacité d’exploitation.',
  },
  {
    number: 'III',
    title: 'Protéger et reprendre',
    chapters: 'Chapitres 7 à 9',
    text: 'Construire sauvegarde, sécurité et continuité autour de tests mesurés, de responsabilités explicites et de preuves consultables.',
  },
  {
    number: 'IV',
    title: 'Migrer et contractualiser',
    chapters: 'Chapitres 10 et 11',
    text: 'Préparer les migrations, les retours arrière, les contrats et la réversibilité sans confondre signature, transfert et reprise réelle.',
  },
  {
    number: 'V',
    title: 'Financer et démontrer la valeur',
    chapters: 'Chapitre 12',
    text: 'Comparer les coûts complets, documenter les hypothèses, tester la sensibilité et revoir la valeur obtenue après la décision.',
  },
  {
    number: 'VI',
    title: 'Outiller et faire évoluer',
    chapters: 'Chapitres 13 à 15',
    text: 'Définir des indicateurs utiles, préparer le comité de direction et conduire une feuille de route à 30 / 60 / 90 jours.',
  },
]

export const bookAnnexes = [
  ['Annexe A', 'Audit flash d’infrastructure en 30 points'],
  ['Annexe B', 'Cahier des charges type pour un prestataire informatique'],
  ['Annexe C', 'Check-list migration cloud'],
  ['Annexe D', 'Modèle de comité de direction informatique'],
  ['Annexe E', 'Sources et références'],
]

export interface Offer {
  id: 'livre' | 'decideurs' | 'managers' | 'equipe-it' | 'coffret'
  name: string
  shortName: string
  description: string
  cover: string
  details: string[]
  formats: string
}

export const offers: Offer[] = [
  {
    id: 'livre',
    name: 'Livre Infrastructure SI',
    shortName: 'Le livre',
    description: 'Le guide approfondi pour comprendre, décider et piloter.',
    cover: 'apercus/livre-couverture.webp',
    details: ['125 pages PDF', '15 chapitres et 5 annexes', '45 schémas'],
    formats: 'Word + PDF',
  },
  {
    id: 'decideurs',
    name: 'Boîte à outils des décideurs',
    shortName: 'Décideurs',
    description: 'Arbitrer les risques, les investissements et la résilience.',
    cover: 'apercus/decideurs-couverture.webp',
    details: ['12 fiches pratiques', '4 parcours par situation', 'Classeur de pilotage'],
    formats: 'Word + PDF + Excel',
  },
  {
    id: 'managers',
    name: 'Boîte à outils des managers',
    shortName: 'Managers',
    description: 'Organiser le service, les équipes et les changements.',
    cover: 'apercus/managers-couverture.webp',
    details: ['12 fiches pratiques', '4 parcours par situation', 'Classeur opérationnel'],
    formats: 'Word + PDF + Excel',
  },
  {
    id: 'equipe-it',
    name: 'Boîte à outils de l’équipe IT',
    shortName: 'Équipe IT',
    description: 'Exploiter, contrôler, restaurer et prouver.',
    cover: 'apercus/equipe-it-couverture.webp',
    details: ['12 fiches pratiques', '4 parcours par situation', 'Classeur d’exploitation'],
    formats: 'Word + PDF + Excel',
  },
  {
    id: 'coffret',
    name: 'Coffret Infrastructure SI complet',
    shortName: 'Coffret complet',
    description: 'Le livre et les trois boîtes pour relier décision, organisation et exécution.',
    cover: 'apercus/livre-couverture.webp',
    details: ['11 fichiers', 'Le livre et les 36 outils', 'Tous les parcours et classeurs'],
    formats: 'Word + PDF + Excel',
  },
]
