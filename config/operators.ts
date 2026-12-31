// Operator seed data — source of truth for all pages.
// affiliateUrl goes through /go/[slug]/ which fires GA4 before redirecting.

/** Juridiction réglementaire de l'opérateur. */
export type Jurisdiction = 'offshore' | 'anj' | 'mga-eu'

/** Types de jeux proposés par l'opérateur — discriminant pour hubs et navigation. */
export type GameType = 'casino' | 'sport' | 'poker' | 'horse-racing' | 'esports'

/** KYC policy — quand la vérification d'identité est requise. */
export type KycPolicy = 'none' | 'light' | 'standard' | 'strict'

/** Vitesse indicative du retrait le plus rapide disponible. */
export type WithdrawalSpeed = 'instant' | 'fast' | 'standard' | 'slow'

export interface Operator {
  id: string
  slug: string
  name: string
  shortName?: string
  logoUrl?: string // Set when real PNG/SVG assets are available
  licence: string
  rating: number // out of 10, one decimal
  ratingLabel: 'Excellent' | 'Très bien' | 'Bien' | 'Correct'
  bonusAmount: string // display e.g. "200 €"
  bonusSuffix?: string // e.g. "+ 100 tours"
  bonusConditions: string
  bonusAmountNumber: number // for sorting
  bonusSlug: string // for GA4 data-bonus e.g. "200_euros"
  rtp: number // e.g. 96.4
  paymentMethods: string[] // display abbreviations
  features: string[]
  pros: string[]
  cons: string[]
  verdict: string
  tagline: string // one-liner for podium card
  affiliateUrl: string // real external URL (placeholder for dev)
  /**
   * Juridiction réglementaire de l'opérateur.
   * - 'offshore' : Curaçao, Anjouan, etc. (acceptant les FR sans licence FR)
   * - 'anj' : Licence française ANJ (Winamax, Betclic, etc.)
   * - 'mga-eu' : MGA Malte ou autre licence UE (Dublinbet, N1)
   */
  jurisdiction: Jurisdiction
  /** L'opérateur propose un bonus de bienvenue actif. */
  hasBonus: boolean
  /** L'opérateur a un programme d'affiliation avec commission. */
  isAffiliated: boolean
  /**
   * Variante du disclaimer légal affiché sur les pages de cet opérateur.
   * undefined utilise le fallback 'offshore-default'.
   */
  legalDisclaimerVariant?: 'offshore-default' | 'anj' | 'crypto' | 'esports'
  /**
   * Types de jeux proposés — obligatoire, discriminant pour hubs et navigation future.
   * Ex: ['casino'] pour un pur casino, ['casino', 'sport'] pour un opérateur multi-vertical.
   */
  gameTypes: GameType[]
  /** KYC policy — quand la vérification d'identité est requise. */
  kycPolicy: KycPolicy
  /** Vitesse indicative du retrait le plus rapide disponible. */
  withdrawalSpeed: WithdrawalSpeed
  /** Interface ET support client disponibles en français. */
  supportsFrench: boolean
  /** Année de lancement sur le marché français (si connue). */
  launchYearFrance?: number
  /** Numéro de licence officielle (ex: ANJ FR-ANJ-2016-0017). */
  licenceNumber?: string
}

/**
 * Programme d'affiliation d'un opérateur.
 * Portait du deal: où se trouve le programme, quel tracker utiliser (si actif),
 * quel fallback d'inscription utiliser sinon, le modèle de commission et l'état.
 */
export type AffiliateNetwork =
  | 'royal-partners'
  | 'rainmaker-partners'
  | 'dama-partners'
  | 'n1-partners'
  | 'kindred-affiliates'
  | 'stake-direct'
  | 'direct'
  | 'none'

export type AffiliateModel = 'revshare' | 'cpa' | 'hybrid' | 'none'

export type AffiliateStatus = 'active' | 'pending' | 'none'

export interface AffiliateProgram {
  /** Réseau ou programme direct. */
  network: AffiliateNetwork
  /** ID ou slug du compte chez le réseau (null si pas encore attribué). */
  affiliateId: string | null
  /** URL complète de redirection AVEC tracking (uniquement si status === 'active'). */
  trackerUrl: string | null
  /** URL d'inscription brute (fallback, utilisée tant que trackerUrl est null). */
  fallbackUrl: string
  /** Modèle de commission convenu ou visé. */
  model: AffiliateModel
  /** Détails négociés ou en cours de négociation (humain). */
  commissionDetails?: string
  /** État du deal. */
  status: AffiliateStatus
  /** Date d'activation (ISO) une fois le deal en prod. */
  activatedAt?: string
  /** Notes internes pour arbitrage futur. */
  notes?: string
}

/**
 * Catalogue des programmes d'affiliation par opérateur.
 *
 * Ce registre remplace l'ancien AFFILIATE_URLS (conservé en export dérivé plus bas
 * pour la rétrocompatibilité). Chaque entrée porte l'état d'activation réel du
 * deal, ce qui permet à getAffiliateDestination() de router proprement vers le
 * tracker si actif ou vers l'URL d'inscription brute sinon.
 *
 * Pour activer un opérateur: passer status à 'active', renseigner affiliateId
 * et trackerUrl (URL complète avec paramètres de tracking du réseau), ajouter
 * activatedAt. Le fallbackUrl reste en filet de sécurité et n'est jamais retiré.
 */
export const AFFILIATE_PROGRAMS: Record<string, AffiliateProgram> = {
  // ─── Royal Partners (P0 — inscription en cours) ───────────────────────────
  cresus: {
    network: 'royal-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://cresuscasino-fr.net/fr/register',
    model: 'revshare',
    commissionDetails: 'Cible RevShare 35 % négocié, bump à 40-45 % après 3 mois',
    status: 'pending',
  },
  lucky8: {
    network: 'royal-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://lucky8fr.fr/fr-fr/register',
    model: 'revshare',
    commissionDetails: 'Cible RevShare 35 %',
    status: 'pending',
  },
  'wild-sultan': {
    network: 'royal-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.wildsultan.com/fr/register',
    model: 'revshare',
    commissionDetails: 'Cible RevShare 35 % (comparer avec Rainmaker si double canal)',
    status: 'pending',
  },

  // ─── Rainmaker Partners (P0) ──────────────────────────────────────────────
  madnix: {
    network: 'rainmaker-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.madnix.com/fr/register',
    model: 'revshare',
    commissionDetails: 'Cible RevShare 30-40 % selon volume',
    status: 'pending',
  },
  'magical-spin': {
    network: 'rainmaker-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.magicalspin.com/fr/register',
    model: 'revshare',
    status: 'pending',
  },

  // ─── Stake Direct (P0 — approbation quasi-instantanée) ────────────────────
  stake: {
    network: 'stake-direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://stake.com/fr/registration',
    model: 'revshare',
    commissionDetails: 'Baseline 10 % du house edge, bump négociable après 10-20 FTDs',
    status: 'pending',
    notes: 'Restrictions géo FR possibles — vérifier cohérence tracking après activation',
  },

  // ─── Dama Partners (P1) ───────────────────────────────────────────────────
  casinozer: {
    network: 'dama-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://casinozer.com/fr/register',
    model: 'revshare',
    status: 'none',
  },
  'horus-casino': {
    network: 'dama-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.horuscasino.com/fr/register',
    model: 'revshare',
    status: 'none',
  },
  'casino-extra': {
    network: 'dama-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://casinoextra-fr.fr/fr-fr/register',
    model: 'revshare',
    status: 'none',
  },
  vegadream: {
    network: 'dama-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://vegadream.com/fr/register',
    model: 'revshare',
    status: 'none',
  },

  // ─── N1 Partners (P1) ─────────────────────────────────────────────────────
  'n1-casino': {
    network: 'n1-partners',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.n1casino.com/fr/welcome-page',
    model: 'revshare',
    commissionDetails: "RevShare 25-45 %, CPA jusqu'à 650 €",
    status: 'none',
  },

  // ─── Programmes directs (P2) ──────────────────────────────────────────────
  tortuga: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.tortuga.bet/fr/register',
    model: 'revshare',
    status: 'none',
  },
  'banzai-slots': {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.banzaislots.com/fr/register',
    model: 'revshare',
    status: 'none',
  },
  'bitcoin-penguin': {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://bitcoinpenguin.org/register',
    model: 'revshare',
    status: 'none',
  },
  dublinbet: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.dublinbet.com/fr/register',
    model: 'revshare',
    status: 'none',
  },
  mystake: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://mystake.com/fr/register',
    model: 'revshare',
    status: 'none',
    notes: "Opérateur présent dans le catalogue, URL d'inscription à vérifier avant activation",
  },

  // ─── Crypto casinos sans-KYC (P2 — support du cluster SEO sans-KYC) ───────
  'bc-game': {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://bc.game/i-fr/',
    model: 'revshare',
    commissionDetails: 'BC.Game Partners — RevShare 25-45 %, lifetime',
    status: 'none',
  },
  rollbit: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://rollbit.com/',
    model: 'revshare',
    commissionDetails: 'Rollbit Affiliates — RevShare 15-30 %',
    status: 'none',
  },
  bitstarz: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.bitstarz.com/fr',
    model: 'revshare',
    commissionDetails: 'BitStarz Partners — RevShare 25-40 %',
    status: 'none',
  },
  shuffle: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://shuffle.com/',
    model: 'revshare',
    commissionDetails: "Shuffle Partners — RevShare jusqu'à 40 %, programme jeune",
    status: 'none',
  },

  // ─── Opérateurs ANJ (programmes directs, P2) ──────────────────────────────
  winamax: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.winamax.fr/inscription',
    model: 'cpa',
    commissionDetails: 'Cible CPA 25-50 € par FTD via Winamax Partenaires',
    status: 'none',
  },
  betclic: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.betclic.fr/inscription',
    model: 'cpa',
    commissionDetails: 'Cible CPA 20-50 € (Betclic Partners ou Awin)',
    status: 'none',
  },
  unibet: {
    network: 'kindred-affiliates',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.unibet.fr/inscription',
    model: 'revshare',
    commissionDetails: 'Kindred Affiliates — RevShare 25-40 %',
    status: 'none',
  },
  pmu: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.pmu.fr/inscription',
    model: 'cpa',
    status: 'none',
  },
  pokerstars: {
    network: 'direct',
    affiliateId: null,
    trackerUrl: null,
    fallbackUrl: 'https://www.pokerstars.fr/inscription',
    model: 'cpa',
    commissionDetails: 'PokerStars Partners — CPA 25-100 € poker',
    status: 'none',
  },
}

/**
 * Retourne l'URL de destination finale pour un opérateur.
 * - Si un tracker est actif, l'utiliser.
 * - Sinon, logger un warning (visible dans les logs Vercel) et renvoyer le
 *   fallback d'inscription brute. Le fallback ne génère aucune commission mais
 *   préserve l'expérience utilisateur et évite les 404 sur /go/.
 */
export function getAffiliateDestination(slug: string): string | null {
  const program = AFFILIATE_PROGRAMS[slug]
  if (!program) {
    console.error(`[affiliate] Opérateur inconnu dans AFFILIATE_PROGRAMS: ${slug}`)
    return null
  }
  if (program.status === 'active' && program.trackerUrl) {
    return program.trackerUrl
  }
  console.warn(
    `[affiliate] Fallback URL utilisée pour ${slug} ` +
      `(status: ${program.status}, network: ${program.network})`
  )
  return program.fallbackUrl
}

/**
 * Rétrocompatibilité: expose l'ancien format AFFILIATE_URLS dérivé du nouveau
 * registre AFFILIATE_PROGRAMS. À supprimer progressivement une fois tous les
 * callers migrés vers getAffiliateDestination().
 */
export const AFFILIATE_URLS: Record<string, string> = Object.fromEntries(
  Object.entries(AFFILIATE_PROGRAMS).map(([slug, program]) => [
    slug,
    program.trackerUrl ?? program.fallbackUrl,
  ])
)

const LOGO_URLS: Record<string, string> = {
  cresus: '/logos/cresus.png',
  lucky8: '/logos/lucky8.png',
  'wild-sultan': '/logos/wild-sultan.png',
  madnix: '/logos/madnix.png',
  'magical-spin': '/logos/magical-spin.png',
  casinozer: '/logos/casinozer.png',
  tortuga: '/logos/tortuga.png',
  'banzai-slots': '/logos/banzai-slots.svg',
  stake: '/logos/stake.png',
  mystake: '/logos/mystake.png',
  'bitcoin-penguin': '/logos/bitcoin-penguin.png',
  dublinbet: '/logos/dublinbet.png',
  vegadream: '/logos/vegadream.png',
  'horus-casino': '/logos/horus-casino.png',
  'n1-casino': '/logos/n1-casino.png',
  'casino-extra': '/logos/casino-extra.png',
}

function goUrl(slug: string) {
  return `/go/${slug}/`
}

export const operators: Operator[] = [
  {
    id: 'cresus',
    slug: 'cresus',
    name: 'Crésus Casino',
    shortName: 'Cresus',
    licence: 'Curaçao 8048',
    rating: 9.2,
    ratingLabel: 'Excellent',
    bonusAmount: '200 €',
    bonusSuffix: '+ 100 tours',
    bonusConditions: 'Wager 35× · dépôt min. 20 €',
    bonusAmountNumber: 200,
    bonusSlug: '200_euros',
    rtp: 96.4,
    paymentMethods: ['VISA', 'MC', '₿', 'PAYS'],
    features: ['Retrait 24h', '2 100+ jeux', 'Support FR'],
    pros: [
      'Meilleur rapport bonus/conditions du marché FR',
      'Retrait en moins de 24h',
      'Support en français 7j/7',
      'Plus de 2 100 jeux',
    ],
    cons: [
      'Interface vieillissante',
      'Pas de cashback hebdomadaire',
      'Limite de mise un peu restrictive',
    ],
    verdict:
      'Cresus est notre n°1 pour le marché français : meilleur équilibre bonus généreux, retraits rapides et service client francophone.',
    tagline: 'Le meilleur équilibre ludothèque / retraits rapides pour le marché français.',
    logoUrl: LOGO_URLS['cresus'],
    affiliateUrl: goUrl('cresus'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'standard',
    withdrawalSpeed: 'fast',
    supportsFrench: true,
  },
  {
    id: 'lucky8',
    slug: 'lucky8',
    name: 'Lucky8',
    licence: 'Curaçao',
    rating: 8.9,
    ratingLabel: 'Excellent',
    bonusAmount: '100 €',
    bonusSuffix: '+ 100 tours',
    bonusConditions: 'Wager 35× · sans code promo',
    bonusAmountNumber: 100,
    bonusSlug: '100_euros',
    rtp: 96.1,
    paymentMethods: ['VISA', 'MC', 'PAYS'],
    features: ['Tournois slots', 'Cashback hebdo', 'Support FR', '1 800+ jeux'],
    pros: [
      'Tournois de machines à sous réguliers',
      'Cashback hebdomadaire 10%',
      'Bonus sans code promo',
    ],
    cons: [
      'Pas de support téléphonique',
      'Processus de vérification long',
      'Limite de retrait journalière',
    ],
    verdict:
      'Lucky8 se distingue par ses tournois et son cashback hebdomadaire, idéal pour les joueurs réguliers de slots.',
    tagline: 'Tournois de machines à sous et cashback hebdomadaire généreux.',
    logoUrl: LOGO_URLS['lucky8'],
    affiliateUrl: goUrl('lucky8'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'standard',
    withdrawalSpeed: 'standard',
    supportsFrench: true,
  },
  {
    id: 'wild-sultan',
    slug: 'wild-sultan',
    name: 'Wild Sultan',
    licence: 'Curaçao',
    rating: 8.7,
    ratingLabel: 'Excellent',
    bonusAmount: '500 €',
    bonusSuffix: '+ 20 tours',
    bonusConditions: 'Wager 30× · dépôt min. 20 €',
    bonusAmountNumber: 500,
    bonusSlug: '500_euros',
    rtp: 96.0,
    paymentMethods: ['VISA', '₿', 'ETH'],
    features: ['Crypto instantané', 'Live premium', '1 500+ jeux'],
    pros: [
      'Retraits crypto instantanés',
      'Sélection de tables live premium',
      'Wager parmi les plus bas du marché',
    ],
    cons: [
      'Peu de méthodes de paiement classiques',
      'Interface en anglais principalement',
      'Support parfois lent',
    ],
    verdict:
      'Wild Sultan est le choix idéal pour les joueurs crypto qui veulent des retraits immédiats et une expérience live haut de gamme.',
    tagline: 'Le spécialiste des retraits crypto instantanés et du live game premium.',
    logoUrl: LOGO_URLS['wild-sultan'],
    affiliateUrl: goUrl('wild-sultan'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'light',
    withdrawalSpeed: 'instant',
    supportsFrench: false,
  },
  {
    id: 'madnix',
    slug: 'madnix',
    name: 'Madnix',
    licence: 'Curaçao',
    rating: 8.5,
    ratingLabel: 'Très bien',
    bonusAmount: '300 €',
    bonusSuffix: '+ 100 tours',
    bonusConditions: 'Wager 40× · dépôt min. 20 €',
    bonusAmountNumber: 300,
    bonusSlug: '300_euros',
    rtp: 95.8,
    paymentMethods: ['VISA', 'MC', '₿'],
    features: ['Design immersif', 'Missions quotidiennes', '3 047 jeux'],
    pros: [
      '3 047 jeux disponibles',
      'Programme de fidélité avec missions',
      'Design soigné et immersif',
    ],
    cons: [
      'Conditions de bonus élevées (40×)',
      'Support moins réactif la nuit',
      'Pas de Paysafecard',
    ],
    verdict:
      'Madnix catalogue 3 047 jeux précisément sourcés (juin 2026), idéal pour les joueurs qui veulent de la variété et des missions quotidiennes de fidélité.',
    tagline: 'Un catalogue de 3 047 jeux et des missions de fidélité qui récompensent vraiment.',
    logoUrl: LOGO_URLS['madnix'],
    affiliateUrl: goUrl('madnix'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'standard',
    withdrawalSpeed: 'standard',
    supportsFrench: true,
  },
  {
    id: 'magical-spin',
    slug: 'magical-spin',
    name: 'Magical Spin',
    licence: 'Curaçao',
    rating: 8.3,
    ratingLabel: 'Très bien',
    bonusAmount: '1 000 €',
    bonusSuffix: '+ 100 tours',
    bonusConditions: 'Wager 35× · 4 premiers dépôts',
    bonusAmountNumber: 1000,
    bonusSlug: '1000_euros',
    rtp: 95.6,
    paymentMethods: ['VISA', 'MC', 'PAYS'],
    features: ['Bonus 4 dépôts', 'VIP dédié FR', '2 000+ jeux'],
    pros: [
      'Le plus gros package de bienvenue (1 000 €)',
      'Gestionnaire VIP dédié',
      'Excellent service francophone',
    ],
    cons: ['Bonus réparti sur 4 dépôts', 'Interface moins moderne', 'Retraits en 48-72h'],
    verdict:
      'Magical Spin propose le package de bienvenue le plus généreux en valeur absolue, avec un accompagnement VIP de qualité.',
    tagline: 'Le plus gros bonus de bienvenue du marché et un suivi VIP personnalisé.',
    logoUrl: LOGO_URLS['magical-spin'],
    affiliateUrl: goUrl('magical-spin'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'standard',
    withdrawalSpeed: 'standard',
    supportsFrench: true,
  },
  // ── Casinozer (enrichi juin 2026) ───────────────────────────────────────────
  {
    id: 'casinozer',
    slug: 'casinozer',
    name: 'Casinozer',
    shortName: 'Casinozer',
    licence: 'Curaçao',
    rating: 8.3,
    ratingLabel: 'Très bien',
    bonusAmount: '100 FS',
    bonusSuffix: 'sans wager',
    bonusConditions: 'Aucune condition de mise — gains retirables immédiatement',
    bonusAmountNumber: 100,
    bonusSlug: '100_fs_sans_wager',
    rtp: 96.33,
    paymentMethods: ['VISA', 'MC', 'SKRL', 'NTLR', 'PAYS', '₿', 'ETH', 'USDT'],
    features: [
      '100 FS sans wager',
      'Crypto natif BTC/ETH/USDT',
      'VIP Cyber-City 6 niveaux 15%',
      'Live chat 24h/24, 7j/7 FR',
    ],
    pros: [
      '100 FS sans wager — gains retirables immédiatement, seule offre du repo sans condition de mise',
      'Crypto natif : BTC, ETH, LTC, DOGE, USDT TRC-20 — retrait sous 24h après KYC',
      'Live chat 24h/24, 7j/7 en français',
      'Catalogue 5 000+ jeux via 66+ fournisseurs — slots, live (340 tables), sport, e-sport',
      "VIP Cyber-City 6 niveaux — cashback jusqu'à 15 % versé en argent réel",
    ],
    cons: [
      "Pas d'application native — PWA uniquement (pas sur App Store ni Google Play)",
      'KYC obligatoire > 2 000 € de retrait — délai 24 à 48h pour la première vérification',
      'Avis Trustpilot mitigés sur la rapidité des retraits fiat pour les montants importants',
      'Hors licence ANJ — cadre réglementaire Curaçao moins protecteur',
    ],
    verdict:
      "Casinozer est un casino crypto-first sous licence Curaçao avec 100 FS sans wager (gains retirables immédiatement), 5 000+ jeux et un programme VIP Cyber-City 6 niveaux jusqu'à 15 % de cashback.",
    tagline: "Casino crypto-first — 100 FS sans wager, VIP Cyber-City jusqu'à 15 % cashback.",
    logoUrl: LOGO_URLS['casinozer'],
    affiliateUrl: goUrl('casinozer'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    legalDisclaimerVariant: 'offshore-default',
    gameTypes: ['casino', 'sport', 'esports'],
    kycPolicy: 'strict',
    withdrawalSpeed: 'fast',
    supportsFrench: true,
    launchYearFrance: 2021,
  },
  {
    id: 'tortuga',
    slug: 'tortuga',
    name: 'Tortuga Casino',
    shortName: 'Tortuga',
    licence: 'Curaçao',
    rating: 7.9,
    ratingLabel: 'Bien',
    bonusAmount: '750 €',
    bonusSuffix: '+ 30 tours',
    bonusConditions: 'Wager 30× · dépôt min. 20 €',
    bonusAmountNumber: 750,
    bonusSlug: '750_euros',
    rtp: 95.2,
    paymentMethods: ['VISA', 'MC'],
    features: ['Wager bas (30×)', 'Thème aventure', '1 200+ jeux'],
    pros: [
      'Conditions de mise parmi les plus basses (30×)',
      'Bonus sur plusieurs dépôts',
      'Thème original et engageant',
    ],
    cons: [
      'Peu de méthodes de paiement',
      'Moins de jeux que la concurrence',
      'Support par e-mail uniquement',
    ],
    verdict:
      'Tortuga se distingue par ses conditions de wager basses, idéal pour les joueurs qui veulent réellement récupérer leurs bonus.',
    tagline: 'Le wager le plus bas du top 10 — les conditions les plus honnêtes du marché.',
    logoUrl: LOGO_URLS['tortuga'],
    affiliateUrl: goUrl('tortuga'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'standard',
    withdrawalSpeed: 'standard',
    supportsFrench: false,
  },
  {
    id: 'banzai-slots',
    slug: 'banzai-slots',
    name: 'Banzai Slots',
    licence: 'Curaçao',
    rating: 7.7,
    ratingLabel: 'Bien',
    bonusAmount: '250 €',
    bonusSuffix: '+ 50 tours',
    bonusConditions: 'Wager 40× · dépôt min. 15 €',
    bonusAmountNumber: 250,
    bonusSlug: '250_euros',
    rtp: 95.0,
    paymentMethods: ['VISA', 'MC', 'SKRL'],
    features: ['Slots exclusifs', 'Tournois quotidiens', '1 600+ jeux'],
    pros: [
      'Tournois slots quotidiens avec cagnotte',
      'Slots exclusifs introuvables ailleurs',
      'Dépôt minimum faible (15 €)',
    ],
    cons: ['Wager élevé (40×)', 'Pas de crypto', 'Live casino limité'],
    verdict:
      'Banzai Slots est le paradis des fans de machines à sous avec ses tournois quotidiens et ses exclusivités.',
    tagline: 'Tournois slots quotidiens et jeux exclusifs pour les amateurs de machines à sous.',
    logoUrl: LOGO_URLS['banzai-slots'],
    affiliateUrl: goUrl('banzai-slots'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'standard',
    withdrawalSpeed: 'standard',
    supportsFrench: false,
  },
  {
    id: 'stake',
    slug: 'stake',
    name: 'Stake Casino',
    shortName: 'Stake',
    licence: 'Curaçao eGaming',
    rating: 7.5,
    ratingLabel: 'Bien',
    bonusAmount: '—',
    bonusConditions: 'Sans bonus de bienvenue',
    bonusAmountNumber: 0,
    bonusSlug: 'no-bonus',
    rtp: 97.0,
    paymentMethods: ['BTC', 'ETH', 'USDT', 'LTC', 'DOGE', 'XRP', 'SOL'],
    features: [
      'Crypto exclusif 100%',
      'Stake Originals Provably Fair',
      '100k$/jour Daily Races',
      'Aucun wager',
    ],
    pros: [
      'Crypto-first 100 % exclusif — 10+ devises, retraits traités en moins de 2 heures',
      'Stake Originals Provably Fair — jeux propriétaires vérifiables blockchain (RTP 97–99 %)',
      'Partenariats sport mondial premium (UFC sponsor officiel, Stake F1 Team, Drake ambassadeur)',
      'Pas de bonus, pas de wager — promotions via Daily Races 100 000 $/j et Tombola 75 000 $/sem.',
      'Live chat 24h/24, 7j/7 en français — réponse < 2 min (test)',
    ],
    cons: [
      "⚠️ Pas d'ANJ — opérateur Curaçao non agréé en France ; accès via VPN possible avec risque blocage KYC",
      "Pas d'application native ni PWA — site mobile navigateur uniquement",
      'Seuil VIP élitiste : 10 000 € misés pour le niveau Bronze',
      'Exclusivement crypto — aucune méthode de paiement fiat disponible',
      'Note Trustpilot 4,2/5 mitigée (~6 500 avis) — plaintes RTP perçu et KYC tardif',
    ],
    verdict:
      "Stake est le casino crypto-first mondial fondé en 2017, fonctionnant exclusivement en cryptomonnaies (10+ devises) et distribuant ses promotions sans bonus de bienvenue via Daily Races (100 000 $/j) et Tombola hebdomadaire. Ses Stake Originals Provably Fair (Plinko, Mines, Crash) sont vérifiables sur la blockchain. ⚠️ Pas d'ANJ : accès depuis la France via VPN, risque de blocage KYC.",
    tagline: 'Crypto-first mondial — Stake Originals Provably Fair et partenariats premium UFC/F1.',
    logoUrl: LOGO_URLS['stake'],
    affiliateUrl: goUrl('stake'),
    jurisdiction: 'offshore',
    hasBonus: false,
    isAffiliated: true,
    legalDisclaimerVariant: 'offshore-default',
    gameTypes: ['casino', 'sport', 'esports'],
    kycPolicy: 'strict',
    withdrawalSpeed: 'fast',
    supportsFrench: true,
    launchYearFrance: 2017,
  },
  {
    id: 'bitcoin-penguin',
    slug: 'bitcoin-penguin',
    name: 'BitcoinPenguin',
    licence: 'Curaçao',
    rating: 7.3,
    ratingLabel: 'Bien',
    bonusAmount: '150 €',
    bonusSuffix: '+ 75 tours',
    bonusConditions: 'Wager 50× · BTC uniquement',
    bonusAmountNumber: 150,
    bonusSlug: '150_euros',
    rtp: 96.8,
    paymentMethods: ['₿', 'LTC', 'ETH', 'DOGE'],
    features: ['BTC & altcoins', 'Anonyme', '1 000+ jeux'],
    pros: ['Accepte de nombreuses cryptomonnaies', 'Jeu anonyme possible', 'RTP élevé (96.8%)'],
    cons: ['Wager très élevé (50×)', 'Pas de monnaies fiat', 'Support limité en FR'],
    verdict:
      "BitcoinPenguin est idéal pour les joueurs crypto qui privilégient l'anonymat et acceptent des conditions de bonus plus strictes.",
    tagline: "Anonymat crypto garanti et large sélection d'altcoins pour les puristes.",
    logoUrl: LOGO_URLS['bitcoin-penguin'],
    affiliateUrl: goUrl('bitcoin-penguin'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    legalDisclaimerVariant: 'crypto',
    gameTypes: ['casino'],
    kycPolicy: 'none',
    withdrawalSpeed: 'instant',
    supportsFrench: false,
  },
  // ── Crypto casinos sans-KYC additionnels (support cluster SEO sans-KYC) ────
  {
    id: 'bc-game',
    slug: 'bc-game',
    name: 'BC.Game',
    shortName: 'BC.Game',
    licence: 'Curaçao',
    rating: 8.1,
    ratingLabel: 'Très bien',
    bonusAmount: '20 000 $',
    bonusSuffix: 'sur 4 dépôts',
    bonusConditions: 'Wager 40× · crypto natif',
    bonusAmountNumber: 20000,
    bonusSlug: '20000_usd',
    rtp: 97.3,
    paymentMethods: ['₿', 'ETH', 'USDT', 'LTC', 'DOGE', 'SOL', 'XRP'],
    features: [
      '150+ cryptomonnaies acceptées',
      'Originals Provably Fair',
      '8 000+ jeux',
      'KYC différé',
    ],
    pros: [
      'Catalogue crypto parmi les plus larges du marché — 150+ devises acceptées',
      '8 000+ jeux dont les BC Originals vérifiables sur blockchain',
      "KYC différé jusqu'à 3 BTC de retrait cumulés — seuil parmi les plus élevés",
      'Retraits traités en 5-10 minutes en crypto',
      'Interface disponible en français',
    ],
    cons: [
      "⚠️ Pas d'ANJ — opérateur Curaçao non agréé en France",
      'Bonus de bienvenue aux conditions complexes (étalé sur 4 dépôts avec wagers distincts)',
      'Support FR limité en volume — réponses chat plus rapides en anglais',
      'Pas de méthodes de paiement fiat',
    ],
    verdict:
      "BC.Game joue dans la cour des plus gros casinos crypto mondiaux avec un catalogue de 8 000+ jeux et 150+ cryptomonnaies acceptées. Son KYC différé jusqu'à 3 BTC cumulés est l'un des plus souples du marché, ce qui en fait une référence pour les joueurs crypto confirmés. ⚠️ Pas d'ANJ.",
    tagline: "Catalog crypto géant (8 000+ jeux, 150+ devises) et KYC différé jusqu'à 3 BTC.",
    affiliateUrl: goUrl('bc-game'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    legalDisclaimerVariant: 'crypto',
    gameTypes: ['casino', 'sport'],
    kycPolicy: 'light',
    withdrawalSpeed: 'fast',
    supportsFrench: true,
    launchYearFrance: 2017,
  },
  {
    id: 'rollbit',
    slug: 'rollbit',
    name: 'Rollbit',
    shortName: 'Rollbit',
    licence: 'Curaçao',
    rating: 7.8,
    ratingLabel: 'Bien',
    bonusAmount: '—',
    bonusConditions: 'Sans bonus de bienvenue · Rewards à la place',
    bonusAmountNumber: 0,
    bonusSlug: 'no-bonus',
    rtp: 97.5,
    paymentMethods: ['₿', 'ETH', 'USDT', 'SOL'],
    features: [
      'Retraits instantanés',
      'Rollbot et Jackpot originals',
      'Sport & trading crypto',
      'KYC différé',
    ],
    pros: [
      'Retraits réellement instantanés — confirmation blockchain moyenne 30 secondes',
      'Pas de bonus avec wager — système de Rakeback et Rewards distribués en continu',
      'Catalogue Originals de qualité (Rollbot, X-Roulette, X-Crash)',
      'Trading crypto intégré à la plateforme pour les traders-joueurs',
    ],
    cons: [
      "⚠️ Pas d'ANJ — opérateur Curaçao non agréé en France",
      "Pas de bonus de bienvenue classique — rebute les joueurs qui cherchent une offre à l'inscription",
      'Catalogue slot plus modeste (~4 000 jeux) que les généralistes crypto',
      'Support anglais principalement — pas de chat français dédié',
    ],
    verdict:
      "Rollbit cible les joueurs crypto expérimentés qui préfèrent un rakeback continu à un bonus de bienvenue classique. Ses retraits instantanés (30 s en moyenne) et son intégration trading crypto en font un choix distinctif. ⚠️ Pas d'ANJ, interface anglaise.",
    tagline: 'Retraits crypto instantanés (30 s), rakeback continu, trading intégré.',
    affiliateUrl: goUrl('rollbit'),
    jurisdiction: 'offshore',
    hasBonus: false,
    isAffiliated: true,
    legalDisclaimerVariant: 'crypto',
    gameTypes: ['casino', 'sport'],
    kycPolicy: 'light',
    withdrawalSpeed: 'instant',
    supportsFrench: false,
    launchYearFrance: 2020,
  },
  {
    id: 'bitstarz',
    slug: 'bitstarz',
    name: 'BitStarz',
    shortName: 'BitStarz',
    licence: 'Curaçao',
    rating: 8.3,
    ratingLabel: 'Très bien',
    bonusAmount: '500 €',
    bonusSuffix: '+ 180 tours',
    bonusConditions: 'Wager 40× · crypto ou fiat',
    bonusAmountNumber: 500,
    bonusSlug: '500_euros',
    rtp: 97.1,
    paymentMethods: ['₿', 'ETH', 'LTC', 'DOGE', 'EUR', 'VISA', 'MC'],
    features: [
      'Hybride crypto/fiat',
      '4 000+ jeux premium',
      'Retraits sous 10 minutes',
      'KYC différé',
    ],
    pros: [
      "Hybride crypto et fiat — l'un des rares à accepter les deux sans friction",
      'Catalogue 4 000+ jeux avec tous les grands providers (Pragmatic, Hacksaw, NoLimit City)',
      'Retraits moyens testés sous 10 minutes en crypto, sous 24h en fiat',
      "KYC différé jusqu'à 2 500 € de retrait cumulé",
      'Récompenses Trustpilot et AskGamblers depuis plusieurs années',
    ],
    cons: [
      "⚠️ Pas d'ANJ — opérateur Curaçao non agréé en France",
      'Wager 40× sur bonus — au-dessus de notre seuil de recommandation (35×)',
      'Plafond de retrait hebdomadaire de 10 000 € sauf comptes VIP',
      'Interface française basique, meilleure expérience en anglais',
    ],
    verdict:
      "BitStarz est le choix équilibré du segment crypto : hybride fiat/crypto, catalogue premium de 4 000+ jeux, KYC différé jusqu'à 2 500 €, et une réputation solide depuis 2014. Son wager 40× reste élevé mais compensé par la qualité globale. ⚠️ Pas d'ANJ.",
    tagline: 'Hybride fiat/crypto premium, 4 000+ jeux, KYC différé et retraits sous 10 min.',
    affiliateUrl: goUrl('bitstarz'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    legalDisclaimerVariant: 'crypto',
    gameTypes: ['casino'],
    kycPolicy: 'light',
    withdrawalSpeed: 'fast',
    supportsFrench: true,
    launchYearFrance: 2014,
  },
  {
    id: 'shuffle',
    slug: 'shuffle',
    name: 'Shuffle',
    shortName: 'Shuffle',
    licence: 'Anjouan',
    rating: 7.6,
    ratingLabel: 'Bien',
    bonusAmount: '1 000 $',
    bonusSuffix: 'Rakeback 10 %',
    bonusConditions: 'Rakeback continu · pas de wager classique',
    bonusAmountNumber: 1000,
    bonusSlug: '1000_usd',
    rtp: 97.2,
    paymentMethods: ['₿', 'ETH', 'USDT', 'LTC', 'SOL'],
    features: [
      'Rakeback 10 % continu',
      'Licence Anjouan récente',
      'Originals maison',
      'KYC différé',
    ],
    pros: [
      'Rakeback 10 % distribué en continu — alternative claire au bonus de bienvenue classique',
      'Licence Anjouan (OFA) récente — moins stricte que Curaçao sur certains aspects KYC',
      'Catalogue Originals distinctifs (Shuffle Dice, Shuffle Crash)',
      'Retraits en moins de 5 minutes en moyenne',
      "KYC différé jusqu'à 2 BTC cumulés",
    ],
    cons: [
      "⚠️ Pas d'ANJ — opérateur Anjouan non agréé en France",
      "Opérateur jeune (2022) — moins d'historique public que BitStarz ou Stake",
      'Catalogue slot ~3 500 jeux, en dessous des leaders crypto',
      'Pas de support francophone dédié — chat anglais uniquement',
    ],
    verdict:
      "Shuffle est un casino crypto jeune (2022) qui joue la carte du rakeback continu plutôt que du bonus de bienvenue classique. Sa licence Anjouan et son KYC différé à 2 BTC en font une option intéressante pour les joueurs crypto confirmés qui veulent diversifier au-delà des leaders historiques. ⚠️ Pas d'ANJ.",
    tagline: 'Rakeback crypto 10 % en continu, licence Anjouan, KYC différé 2 BTC.',
    affiliateUrl: goUrl('shuffle'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    legalDisclaimerVariant: 'crypto',
    gameTypes: ['casino', 'sport'],
    kycPolicy: 'light',
    withdrawalSpeed: 'instant',
    supportsFrench: false,
    launchYearFrance: 2022,
  },
  // ── Nouveaux opérateurs Phase 9 ─────────────────────────────────────────────
  {
    id: 'dublinbet',
    slug: 'dublinbet',
    name: 'Dublinbet',
    shortName: 'Dublinbet',
    licence: 'MGA (Malte)',
    rating: 7.1,
    ratingLabel: 'Bien',
    bonusAmount: '500 €',
    bonusSuffix: '+ 100 tours',
    bonusConditions: 'Wager 35× · dépôt min. 20 €',
    bonusAmountNumber: 500,
    bonusSlug: '500_euros',
    rtp: 96.5,
    paymentMethods: ['VISA', 'MC', 'SKRL', 'PAYS'],
    features: ['Licence MGA', 'Live specialist', '2 000+ jeux'],
    pros: [
      'Licence MGA — la plus protectrice du marché',
      'Spécialiste du live casino depuis 2010',
      'Retraits rapides et fiables',
    ],
    cons: [
      'Interface moins moderne que la concurrence',
      'Pas de crypto',
      'Catalogue de slots moins vaste',
    ],
    verdict:
      'Dublinbet est la référence live du marché, avec la licence MGA qui offre le niveau de protection le plus élevé pour les joueurs.',
    tagline: 'Licence MGA et live casino premium — le choix sécurité pour les joueurs exigeants.',
    logoUrl: LOGO_URLS['dublinbet'],
    affiliateUrl: goUrl('dublinbet'),
    jurisdiction: 'mga-eu',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'strict',
    withdrawalSpeed: 'fast',
    supportsFrench: false,
  },
  {
    id: 'vegadream',
    slug: 'vegadream',
    name: 'Vegadream',
    licence: 'Curaçao',
    rating: 6.9,
    ratingLabel: 'Bien',
    bonusAmount: '200 €',
    bonusSuffix: '+ 50 tours',
    bonusConditions: 'Wager 35× · dépôt min. 20 €',
    bonusAmountNumber: 200,
    bonusSlug: '200_euros',
    rtp: 95.9,
    paymentMethods: ['VISA', 'MC', '₿', 'PAYS'],
    features: ['Support FR 24h', 'Interface française', '1 800+ jeux'],
    pros: [
      'Support francophone 24h/24',
      'Interface entièrement en français',
      'Promotions hebdomadaires régulières',
    ],
    cons: [
      'Catalogue en dessous des leaders',
      'Retraits 48–72h par CB',
      'Plafond de retrait hebdomadaire faible',
    ],
    verdict:
      'Vegadream est le casino le mieux francisé de notre comparatif — interface, support et promotions pensés pour le marché FR.',
    tagline: 'Le casino le plus francophone du marché — support et interface 100 % FR.',
    logoUrl: LOGO_URLS['vegadream'],
    affiliateUrl: goUrl('vegadream'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'standard',
    withdrawalSpeed: 'slow',
    supportsFrench: true,
  },
  {
    id: 'horus-casino',
    slug: 'horus-casino',
    name: 'Horus Casino',
    shortName: 'Horus',
    licence: 'Curaçao',
    rating: 6.7,
    ratingLabel: 'Bien',
    bonusAmount: '300 €',
    bonusSuffix: '+ 50 tours',
    bonusConditions: 'Wager 40× · dépôt min. 20 €',
    bonusAmountNumber: 300,
    bonusSlug: '300_euros',
    rtp: 95.7,
    paymentMethods: ['VISA', '₿', 'ETH'],
    features: ['Thème égyptien', 'Jackpots progressifs', 'Crypto acceptée'],
    pros: [
      'Jackpots progressifs parmi les plus élevés du marché',
      'Crypto acceptée (BTC, ETH)',
      'Design immersif et cohérent',
    ],
    cons: [
      'Wager élevé (40×)',
      'Support français pas disponible 24h/24',
      'Peu de méthodes de paiement classiques',
    ],
    verdict:
      'Horus Casino attire les chasseurs de jackpots : sa sélection de jackpots progressifs est parmi les plus généreuses du marché.',
    tagline: 'Jackpots progressifs record et thème égyptien immersif pour les chasseurs de gains.',
    logoUrl: LOGO_URLS['horus-casino'],
    affiliateUrl: goUrl('horus-casino'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'light',
    withdrawalSpeed: 'standard',
    supportsFrench: true,
  },
  {
    id: 'n1-casino',
    slug: 'n1-casino',
    name: 'N1 Casino',
    licence: 'MGA (Malte)',
    rating: 6.5,
    ratingLabel: 'Bien',
    bonusAmount: '200 €',
    bonusSuffix: '+ 200 tours',
    bonusConditions: 'Wager 40× · dépôt min. 20 €',
    bonusAmountNumber: 200,
    bonusSlug: '200_euros',
    rtp: 96.0,
    paymentMethods: ['VISA', 'MC', 'SKRL'],
    features: ['Licence MGA', '2 000+ jeux', 'Fondé 2017'],
    pros: [
      'Licence MGA (Malta) — confiance établie depuis 2017',
      '200 tours gratuits inclus dans le bonus',
      'Large sélection de jeux de table',
    ],
    cons: ['Interface vieillissante', 'Wager 40× — dans la fourchette haute', 'Pas de crypto'],
    verdict:
      "N1 Casino est une valeur sûre pour les joueurs qui privilégient la confiance : licence MGA et 8 ans d'activité sans incident notable.",
    tagline: "8 ans d'activité sous licence MGA — la confiance éprouvée dans le temps.",
    logoUrl: LOGO_URLS['n1-casino'],
    affiliateUrl: goUrl('n1-casino'),
    jurisdiction: 'mga-eu',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'strict',
    withdrawalSpeed: 'standard',
    supportsFrench: false,
  },
  {
    id: 'casino-extra',
    slug: 'casino-extra',
    name: 'Casino Extra',
    shortName: 'CasinoExtra',
    licence: 'Curaçao',
    rating: 6.3,
    ratingLabel: 'Bien',
    bonusAmount: '400 €',
    bonusSuffix: '',
    bonusConditions: 'Wager 30× · dépôt min. 20 €',
    bonusAmountNumber: 400,
    bonusSlug: '400_euros',
    rtp: 95.5,
    paymentMethods: ['VISA', 'MC', 'PAYS'],
    features: ['Fondé 2004', 'Extra Club', 'Wager 30×'],
    pros: [
      'Extra Club : programme de fidélité le plus mature de notre comparatif',
      'Wager 30× — parmi les plus bas',
      "20 ans d'expérience — fiabilité démontrée",
    ],
    cons: ['Design daté (interface 2010s)', 'Pas de crypto', 'Catalogue de jeux moins étoffé'],
    verdict:
      "Casino Extra mise sur l'expérience : 20 ans d'activité, un programme de fidélité bien rodé et les conditions de bonus les plus honnêtes de sa gamme de prix.",
    tagline: "20 ans d'expérience et le programme Extra Club le plus fidèle du marché.",
    logoUrl: LOGO_URLS['casino-extra'],
    affiliateUrl: goUrl('casino-extra'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    gameTypes: ['casino'],
    kycPolicy: 'standard',
    withdrawalSpeed: 'standard',
    supportsFrench: false,
  },
  // ── 16. Winamax (premier opérateur ANJ) ────────────────────────────────────
  {
    id: 'winamax',
    slug: 'winamax',
    name: 'Winamax',
    shortName: 'Winamax',
    // logoUrl: à compléter en phase logos
    licence: 'ANJ — Licence française',
    // licenceNumber: TODO vérifier numéro exact sur registre ANJ
    rating: 8.5, // validé Phase 2.1.1 (ajusté depuis placeholder 9.0 Commit 4)
    ratingLabel: 'Très bien',
    // Convention §14 : valeurs placeholder pour hasBonus: false
    bonusAmount: '—',
    bonusSuffix: '',
    bonusConditions: '',
    bonusAmountNumber: 0,
    bonusSlug: 'no-bonus',
    rtp: 0, // placeholder — RTP non central pour poker, à préciser en Commit 4
    paymentMethods: ['VISA', 'MC', 'PPAL'], // ⚠️ à vérifier en Commit 4
    features: ['App native iOS/Android', 'Poker + sport + hippique', 'Licence ANJ'],
    pros: [
      'Notoriété maximale sur le marché français',
      'Application native fluide et complète',
      'Écosystème complet : poker, paris sportifs, hippique',
    ],
    cons: [
      'Pas de jeux de casino — slots, roulette, blackjack (interdit ANJ)',
      'Pas de crypto (cadre réglementaire ANJ)',
    ],
    verdict:
      'Winamax est la référence mainstream du marché français pour le poker et les paris sportifs.',
    tagline: 'Le n°1 français du poker et des paris sportifs — licence ANJ.',
    affiliateUrl: goUrl('winamax'),
    jurisdiction: 'anj',
    hasBonus: false,
    isAffiliated: true,
    legalDisclaimerVariant: 'anj',
    gameTypes: ['poker', 'sport', 'horse-racing'],
    kycPolicy: 'strict',
    withdrawalSpeed: 'fast', // ⚠️ à vérifier précisément en Commit 4
    supportsFrench: true,
    launchYearFrance: 2010,
  },

  // ── 17. Betclic (ANJ — enrichi juin 2026) ───────────────────────────────────
  {
    id: 'betclic',
    slug: 'betclic',
    name: 'Betclic',
    shortName: 'Betclic',
    // logoUrl: à compléter en phase logos
    licence: 'ANJ — Licence française',
    // licenceNumber: TODO valider sur registre ANJ (betclic.fr/legal)
    rating: 8.2, // MediaPronos juin 2026
    ratingLabel: 'Bien',
    // Convention §14 : valeurs placeholder pour hasBonus: false
    bonusAmount: '—',
    bonusSuffix: '',
    bonusConditions: '',
    bonusAmountNumber: 0,
    bonusSlug: 'no-bonus',
    rtp: 0, // non central pour sport/poker/hippique
    paymentMethods: ['VISA', 'MC', 'PPAL', 'VIRT'], // VIRT = virement SEPA Instant
    features: ['App native 4,7/5 iOS', 'SEPA Instant < 15 min', 'Live chat 7j/7', 'Licence ANJ'],
    pros: [
      'Retraits SEPA Instant testés en moins de 15 minutes (MediaPronos)',
      'App native notée 4,7/5 sur iOS et 4,5/5 sur Google Play',
      'Live chat disponible 7 jours sur 7',
      'Partenaire officiel Équipe de France, Top 14 et Betclic Elite',
    ],
    cons: [
      'Pas de jeux de casino ni de live casino (licence ANJ)',
      'Pas de support téléphonique',
      'Pas de crypto',
    ],
    verdict:
      'Betclic est la référence française du pari sportif réglementé. Noté 8,2/10 par MediaPronos, il se distingue par une app mobile primée (4,7/5 iOS), des retraits SEPA Instant testés en moins de 15 minutes et un live chat 7j/7. Opère sous licence ANJ depuis 2010 au sein du groupe Flutter Entertainment.',
    tagline: 'Le pari sportif français — app 4,7/5, retraits < 15 min.',
    affiliateUrl: goUrl('betclic'),
    jurisdiction: 'anj',
    hasBonus: false,
    isAffiliated: true,
    legalDisclaimerVariant: 'anj',
    gameTypes: ['sport', 'poker', 'horse-racing'],
    kycPolicy: 'strict',
    withdrawalSpeed: 'fast', // SEPA Instant testé < 15 min (MediaPronos mai 2026)
    supportsFrench: true,
    launchYearFrance: 2010,
  },

  // ── 18. Unibet (ANJ — enrichi juin 2026) ───────────────────────────────────
  {
    id: 'unibet',
    slug: 'unibet',
    name: 'Unibet',
    shortName: 'Unibet',
    // logoUrl: à compléter en phase logos
    licence: 'ANJ — Licence française',
    // licenceNumber: TODO valider sur registre ANJ
    rating: 8.5,
    ratingLabel: 'Très bien',
    // Convention §14 : valeurs placeholder pour hasBonus: false
    bonusAmount: '—',
    bonusSuffix: '',
    bonusConditions: '',
    bonusAmountNumber: 0,
    bonusSlug: 'no-bonus',
    rtp: 0, // non central pour sport/poker/hippique
    paymentMethods: ['VISA', 'MC', 'PPAL', 'VIRT', 'SKRL'],
    features: [
      'Triple agrément ANJ',
      'Adossement FDJ United depuis 2024',
      'Skrill accepté en retrait',
      'App native 4,6/5 iOS',
    ],
    pros: [
      'Adossé au groupe FDJ United depuis octobre 2024 (État français co-actionnaire)',
      "Jusqu'à 450 € cumulables sur 3 verticales (sport, poker, hippique)",
      'Skrill accepté en retrait — rare parmi les opérateurs ANJ',
      "Live chat testé à moins d'une minute de réponse (Eurosport)",
      'Support téléphonique disponible',
    ],
    cons: [
      'Bonus crédités en freebets (pas en argent réel)',
      'Live chat limité de 8h à minuit, pas de couverture nocturne',
      'Pas de jeux de casino ni de live casino (licence ANJ)',
      'Pas de crypto',
    ],
    verdict:
      "Unibet est un opérateur ANJ adossé au groupe FDJ United depuis octobre 2024 (État français co-actionnaire). La fusion avec Parions Sport en Ligne (24 mars 2026) et l'intégration de Zeturf (juillet 2025) consolident une offre 3 verticales — sport, poker et hippique — depuis un compte unique. L'app est notée 4,6/5 sur 90 000 avis iOS. Le live chat répond en moins d'une minute (Eurosport). Skrill disponible en retrait. Limite : bonus en freebets, pas en argent réel.",
    tagline: 'Triple agrément ANJ adossé à FDJ — sport, poker et turf unifiés.',
    affiliateUrl: goUrl('unibet'),
    jurisdiction: 'anj',
    hasBonus: false,
    isAffiliated: true,
    legalDisclaimerVariant: 'anj',
    gameTypes: ['sport', 'poker', 'horse-racing'],
    kycPolicy: 'strict',
    withdrawalSpeed: 'fast', // retrait instantané annoncé mars 2024 — non testé indépendamment
    supportsFrench: true,
    launchYearFrance: 2010,
  },

  // ── 19. PMU (ANJ — enrichi juin 2026) ───────────────────────────────────────
  {
    id: 'pmu',
    slug: 'pmu',
    name: 'PMU',
    shortName: 'PMU',
    // logoUrl: à compléter en phase logos
    licence: 'ANJ — 3 licences (hippique, sport, poker)',
    licenceNumber: '0002-PH-2015-06-07', // licence hippique principale — numéro poker à préciser
    rating: 8.3,
    ratingLabel: 'Très bien',
    // Convention §14 : valeurs placeholder pour hasBonus: false
    bonusAmount: '—',
    bonusSuffix: '',
    bonusConditions: '',
    bonusAmountNumber: 0,
    bonusSlug: 'no-bonus',
    rtp: 0, // non central pour hippique/sport/poker
    paymentMethods: ['VISA', 'MC', 'PPAL', 'SKRL', 'NTLR', 'PAYS'],
    features: [
      'Quinté+ et 4 formats exclusifs hippiques',
      'GIE depuis 1930 — mission hippique',
      'Bonus sport 100 € cash sans wager',
      'Seuil retrait 1 € — 0 € de frais',
    ],
    pros: [
      '5 formats hippiques exclusifs : Quinté+, Jackpot, Champ Libre, Super 4, Pick 5 — avec streaming Equidia intégré',
      'GIE fondé en 1930, adossé à la filière hippique française (France Galop, Le Trot)',
      'Bonus sport 100 € versé en argent réel sans wager, retirable immédiatement',
      'Seuil de retrait à 1 € — le plus bas du marché, 0 € de frais',
      'Sourdline : service téléphonique dédié aux parieurs malentendants, rare en ANJ FR',
      'Support téléphonique disponible (01 58 73 13 00, appel non surtaxé)',
    ],
    cons: [
      "3 applications séparées (Hippique, Sport, Poker) — pas d'app unifiée",
      'Retrait par virement bancaire uniquement — délai 3 à 5 jours ouvrés',
      'Cotes sport parfois moins compétitives que les pure players sport',
      'Pas de programme de fidélité dédié aux parieurs sport',
      'Pas de jeux de casino ni de live casino (licence ANJ)',
      'Pas de crypto',
    ],
    verdict:
      "PMU est le GIE de la filière hippique française, fondé en 1930. Il opère sous 3 licences ANJ distinctes (hippique, sport, poker) depuis 2010. Sa force majeure est l'hippique, avec 5 formats exclusifs (Quinté+, Jackpot, Champ Libre, Super 4, Pick 5) et le streaming Equidia intégré. Le bonus sport de 100 € est versé en argent réel sans wager, retirable dès 1 € — seuil le plus bas du marché. Support Sourdline pour parieurs malentendants, rare en ANJ FR. À noter : 3 apps séparées et retraits limités au virement bancaire (3-5 jours).",
    tagline: 'Le n°1 français du turf depuis 1930 — Quinté+, sport et poker.',
    affiliateUrl: goUrl('pmu'),
    jurisdiction: 'anj',
    hasBonus: false,
    isAffiliated: true,
    legalDisclaimerVariant: 'anj',
    gameTypes: ['horse-racing', 'sport', 'poker'], // hippique D'ABORD — ADN de l'opérateur
    kycPolicy: 'strict',
    withdrawalSpeed: 'standard', // virement bancaire 3-5 jours ouvrés
    supportsFrench: true,
    launchYearFrance: 2010,
  },

  // ── 20. PokerStars (ANJ — enrichi juin 2026) ─────────────────────────────────
  {
    id: 'pokerstars',
    slug: 'pokerstars',
    name: 'PokerStars',
    shortName: 'PokerStars',
    // logoUrl: à compléter en phase logos
    licence: 'ANJ — 2 licences (poker + sport)',
    licenceNumber: '0006-PS-2016-06-07', // licence sport sourcée — numéro licence poker ANJ à préciser
    rating: 8.4,
    ratingLabel: 'Très bien',
    // Convention §14 : valeurs placeholder pour hasBonus: false
    bonusAmount: '—',
    bonusSuffix: '',
    bonusConditions: '',
    bonusAmountNumber: 0,
    bonusSlug: 'no-bonus',
    rtp: 0, // non central pour poker/sport
    paymentMethods: ['VISA', 'MC', 'PPAL', 'APAY', 'SKRL', 'NTLR'],
    features: [
      'Liquidité partagée ESPT (FR+ES+PT)',
      'WCOOP/SCOOP tournois mondiaux',
      'Stars Rewards 40%',
      'Live chat 24h/24, 7j/7',
    ],
    pros: [
      'Liquidité partagée ESPT (France, Espagne, Portugal) — tables actives 24h/24, prizepools plus élevés',
      "Tournois mondiaux propriétaires WCOOP, SCOOP, SECOOP + Power Path → tickets EPT jusqu'à 9 300 €",
      "Stars Rewards : jusqu'à 40 % de cashback sur le rake pour les joueurs réguliers",
      'Live chat disponible 24h/24, 7j/7',
      "Spin & Bet sport : multiplicateur aléatoire jusqu'à x10 — format propriétaire en France",
    ],
    cons: [
      "2 applications séparées (poker et sport) — pas d'app unifiée",
      'App PokerStars Sports notée 4,2/5 iOS et 3,7/5 Android — qualité UX médiocre',
      "Code d'activation par courrier postal requis à l'inscription (délai à anticiper)",
      'Bonus sport versé en freebets (pas en argent réel)',
      'Pas de jeux de casino ni de live casino (licence ANJ)',
      'Pas de crypto',
    ],
    verdict:
      "PokerStars est la référence mondiale du poker en ligne, présente en France sous licence ANJ depuis 2010. La liquidité partagée ESPT (France, Espagne, Portugal) garantit des tables actives 24h/24. Les tournois WCOOP et SCOOP sont propriétaires. Stars Rewards redistribue jusqu'à 40 % de cashback sur le rake. PokerStars Sports (ex-BetStars, ANJ depuis 2016) ajoute la verticale sport avec le Spin & Bet x10. À noter : 2 apps séparées et app sport notée 4,2/5 iOS.",
    tagline: 'La référence mondiale du poker en ligne, branche sport en complément.',
    affiliateUrl: goUrl('pokerstars'),
    jurisdiction: 'anj',
    hasBonus: false,
    isAffiliated: true,
    legalDisclaimerVariant: 'anj',
    gameTypes: ['poker', 'sport'], // poker D'ABORD — sport en complément (ex-BetStars ANJ 2016)
    kycPolicy: 'strict',
    withdrawalSpeed: 'standard',
    supportsFrench: true,
    launchYearFrance: 2010,
  },
  // ── MyStake (enrichi juin 2026) ──────────────────────────────────────────────
  {
    id: 'mystake',
    slug: 'mystake',
    name: 'MyStake Casino',
    shortName: 'MyStake',
    licence: 'Curaçao Gaming Control Board',
    licenceNumber: 'OGL/2024/1798/1048',
    rating: 7.7,
    ratingLabel: 'Bien',
    bonusAmount: '1 500 €',
    bonusSuffix: ' au choix',
    bonusConditions: 'Wager x30 casino, x10 sport, x60 effectif sur dépôt + bonus',
    bonusAmountNumber: 1500,
    bonusSlug: '1500_euros_au_choix',
    rtp: 96.1,
    paymentMethods: [
      'VISA',
      'MC',
      'APAY',
      'BANK',
      'PAYS',
      'JTON',
      'MIFI',
      'BTC',
      'ETH',
      'USDT',
      'LTC',
      'XRP',
      'DASH',
      'XMR',
      'XLM',
    ],
    features: [
      '4 verticales unifiées',
      'Mini-jeux 60+ exclusifs',
      'Cashback crypto 10% sans wager',
      "Choix 3 bonus à l'inscription",
    ],
    pros: [
      '4 verticales unifiées (casino, sport, e-sport, hippique) dans un compte unique',
      '60+ mini-jeux propriétaires exclusifs développés en interne (Chicken, Dino, Plinko, Crash)',
      'Cashback crypto 10 % sans wager sur chaque dépôt en cryptomonnaie',
      "18 méthodes de dépôt dont 11 cryptos · 3 bonus distincts à l'inscription (1 500 €/600 €/500 €)",
      'Live chat 24h/24, 7j/7 en français',
    ],
    cons: [
      "⚠️ Pas d'ANJ — opérateur Curaçao non agréé en France",
      '⚠️ Délais de retrait réels : 5+ jours (tests 2027) vs 24-48h affichés — SEPA concerné',
      'Aucun retrait par carte bancaire (Visa/Mastercard) — retrait CB non supporté',
      "Pas d'application native ni PWA — site mobile navigateur uniquement",
      'Wager x60 sur le bonus mini-jeux — condition très contraignante',
    ],
    verdict:
      'MyStake est un opérateur offshore fondé en 2019 sous licence Curaçao Gaming Control Board (OGL/2024/1798/1048). Son positionnement repose sur 4 verticales unifiées (casino, sport, e-sport, hippique), 60+ mini-jeux propriétaires exclusifs et un cashback crypto de 10 % sans wager. ⚠️ Non agréé ANJ. Délais de retrait SEPA contestés par des tests indépendants 2027 (5+ jours vs 24-48h affichés). Retrait par carte bancaire non disponible.',
    tagline:
      '4 verticales en 1 compte · 60+ mini-jeux propriétaires · cashback crypto 10 % sans wager.',
    logoUrl: LOGO_URLS['mystake'],
    affiliateUrl: goUrl('mystake'),
    jurisdiction: 'offshore',
    hasBonus: true,
    isAffiliated: true,
    legalDisclaimerVariant: 'offshore-default',
    gameTypes: ['casino', 'sport', 'esports', 'horse-racing'],
    kycPolicy: 'strict',
    withdrawalSpeed: 'standard',
    supportsFrench: true,
    launchYearFrance: 2019,
  },
]

// ── Sorted collections ───────────────────────────────────────────────────────

export const TOP_10 = [...operators].sort((a, b) => b.rating - a.rating).slice(0, 10)
export const TOP_3 = TOP_10.slice(0, 3)

// Lookup by slug (O(1) via Map)
export const operatorBySlug = new Map(operators.map((op) => [op.slug, op]))

// ── Jurisdiction helpers ─────────────────────────────────────────────────────

export const operatorsByJurisdiction: Record<Jurisdiction, Operator[]> = {
  offshore: operators.filter((op) => op.jurisdiction === 'offshore'),
  anj: operators.filter((op) => op.jurisdiction === 'anj'),
  'mga-eu': operators.filter((op) => op.jurisdiction === 'mga-eu'),
}

export const ANJ_OPERATORS = operators.filter((op) => op.jurisdiction === 'anj')
export const OFFSHORE_OPERATORS = operators.filter((op) => op.jurisdiction === 'offshore')

export const isAnjOperator = (op: Operator): boolean => op.jurisdiction === 'anj'
export const hasAffiliateProgram = (op: Operator): boolean => op.isAffiliated

/** Human-readable licence label derived from jurisdiction — used in review templates. */
export function jurisdictionLicenceLabel(jurisdiction: Jurisdiction): string {
  if (jurisdiction === 'anj') return 'Licence ANJ (France)'
  if (jurisdiction === 'mga-eu') return 'Licence MGA (Malte)'
  return 'Licence Curaçao'
}

// ── Hub selection helpers ────────────────────────────────────────────────────

export const operatorsWithoutKyc = operators.filter(
  (op) => op.kycPolicy === 'none' || op.kycPolicy === 'light'
)
export const operatorsWithInstantWithdrawal = operators.filter(
  (op) => op.withdrawalSpeed === 'instant' || op.withdrawalSpeed === 'fast'
)
export const operatorsWithFrenchSupport = operators.filter((op) => op.supportsFrench === true)
export const operatorsWithHighRtp = operators.filter((op) => op.rtp >= 96)
