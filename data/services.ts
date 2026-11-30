export type Service = {
  id: string
  title: string
  outcome: string
  description: string
  deliverables: string[]
  example: { label: string; href: string }
}

/** Offres affichées sur l'accueil. Modifier ici pour changer les textes. */
export const services: Service[] = [
  {
    id: 'ecommerce',
    title: 'Site vitrine & e-commerce',
    outcome: 'Vendre en ligne, payer en Mobile Money.',
    description: 'Un site rapide et soigné qui présente votre marque et encaisse vos commandes, avec Orange Money, MTN, Moov ou Wave.',
    deliverables: ['Design sur mesure', 'Catalogue & panier', 'Paiement Mobile Money', 'SEO & performance'],
    example: { label: 'La Maison Arlett', href: '/projects/la-maison-arlett' },
  },
  {
    id: 'mobile',
    title: 'Application mobile',
    outcome: 'Votre service dans la poche de vos clients.',
    description: 'Une app iOS et Android en React Native, de la maquette à la publication sur les stores.',
    deliverables: ['iOS & Android', 'Notifications push', 'Mode hors ligne', 'Publication stores'],
    example: { label: 'Tontine+', href: '/projects/tontine-plus' },
  },
  {
    id: 'saas',
    title: 'SaaS & outils métier',
    outcome: 'Piloter votre activité depuis un seul écran.',
    description: 'Dashboards, mini-ERP, gestion de stock, rôles et accès : l’outil interne taillé pour votre façon de travailler.',
    deliverables: ['Tableaux de bord', 'Rôles & permissions', 'Stock & commandes', 'Exports & rapports'],
    example: { label: 'Volaille du Bélier', href: '/projects/volaille-du-belier' },
  },
  {
    id: 'refonte',
    title: 'Refonte & performance',
    outcome: 'Un site existant, en plus rapide et plus moderne.',
    description: 'Audit, refonte visuelle, animations, référencement et vitesse de chargement, sans repartir de zéro.',
    deliverables: ['Audit technique', 'Refonte UI', 'Animations', 'Core Web Vitals'],
    example: { label: 'Ayi Premium', href: '/projects/ayi-premium' },
  },
]

export const processSteps = [
  {
    title: 'Appel découverte',
    duration: '30 min, gratuit',
    description: 'On parle de votre projet, de vos objectifs et de votre budget. Vous repartez avec une idée claire de ce qui est faisable.',
  },
  {
    title: 'Proposition & maquette',
    duration: 'Quelques jours',
    description: 'Je vous envoie un devis détaillé et une première maquette. Rien ne démarre sans votre validation.',
  },
  {
    title: 'Développement',
    duration: 'Démos régulières',
    description: 'Je construis par étapes et vous montre l’avancement à chaque étape, sur un lien de test que vous pouvez ouvrir.',
  },
  {
    title: 'Mise en ligne & suivi',
    duration: 'Et après',
    description: 'Déploiement, nom de domaine, formation à l’outil, puis maintenance et évolutions si vous le souhaitez.',
  },
] as const

export const projectTypes = ['Site vitrine', 'E-commerce', 'Application mobile', 'SaaS / outil métier', 'Refonte', 'Autre'] as const
export const budgets = ['Moins de 500 000 FCFA', '500 000 – 1,5 M FCFA', '1,5 – 5 M FCFA', 'Plus de 5 M FCFA', 'À définir ensemble'] as const
export const timelines = ['Urgent (moins d’un mois)', '1 à 3 mois', 'Flexible'] as const
