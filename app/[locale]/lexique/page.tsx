import type { Metadata } from 'next'
export const revalidate = 3600

import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import type { Locale } from '@/i18n/routing'
import { buildHreflang } from '@/lib/i18n/routes'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const isFr = locale === 'fr'
  return {
    title: isFr
      ? 'Lexique du casino en ligne : 85 termes définis clairement (2027)'
      : 'Online casino lexicon: 85 terms clearly defined (2027)',
    description: isFr
      ? 'Glossaire complet du casino en ligne : 85 termes techniques, réglementaires, paiements, jeux et jeu responsable. Définitions courtes, sourcées quand applicable.'
      : 'Complete online casino glossary: 85 technical, regulatory, payment, games and responsible gambling terms. Short, sourced definitions when applicable.',
    alternates: { languages: buildHreflang('/lexique/', '/lexicon/') },
  }
}

interface Term {
  term: string
  letter: string
  category: 'bonus' | 'jeux' | 'paiements' | 'regulation' | 'technique' | 'responsable'
  definition: string
  source?: string
}

const TERMS: Term[] = [
  // A
  {
    term: 'Agrément ANJ',
    letter: 'A',
    category: 'regulation',
    definition:
      "Autorisation officielle délivrée par l'Autorité Nationale des Jeux (France). Ne couvre que le poker, les paris sportifs et les paris hippiques — jamais le casino en ligne classique (slots, roulette, blackjack).",
    source: 'anj.fr',
  },
  {
    term: 'AMLD5',
    letter: 'A',
    category: 'regulation',
    definition:
      "5e directive anti-blanchiment européenne (UE 2018/843), adoptée en 2018, transposée en droit français par l'ordonnance 2020-115. Impose aux opérateurs des obligations strictes de KYC et de traçabilité des fonds.",
    source: 'eur-lex.europa.eu',
  },
  {
    term: 'Anjouan OFA',
    letter: 'A',
    category: 'regulation',
    definition:
      "Régulateur de l'île autonome d'Anjouan (Comores). Licence récente pour certains opérateurs offshore (notamment Shuffle). Moins mature que Curaçao GCB ou MGA Malte.",
  },
  {
    term: 'Assurance (blackjack)',
    letter: 'A',
    category: 'jeux',
    definition:
      "Pari annexe proposé en blackjack quand le croupier montre un As. Mathématiquement désavantageux à long terme (house edge de l'assurance ~5-7 %) — à refuser systématiquement.",
  },
  {
    term: 'Auto-exclusion',
    letter: 'A',
    category: 'responsable',
    definition:
      'Outil permettant à un joueur de bloquer son accès à un ou plusieurs opérateurs pour une durée choisie (7 jours minimum, souvent 3 ans pour FINIADA). Irréversible pendant la période.',
  },

  // B
  {
    term: 'Bonus buy',
    letter: 'B',
    category: 'jeux',
    definition:
      "Fonctionnalité de certaines slots permettant d'acheter directement le bonus round (50× à 200× la mise) au lieu de l'attendre naturellement. Interdit sur les opérateurs ANJ français, autorisé en offshore.",
  },
  {
    term: 'Bonus de bienvenue',
    letter: 'B',
    category: 'bonus',
    definition:
      "Offre proposée lors du premier dépôt d'un nouveau joueur. Structure typique : match (%) sur le dépôt jusqu'à un plafond, souvent complété par des tours gratuits. Soumis à un wager.",
  },
  {
    term: 'Bonus match',
    letter: 'B',
    category: 'bonus',
    definition:
      "Bonus qui double (ou multiplie par X %) le montant déposé, jusqu'à un plafond. Ex : bonus 100 % jusqu'à 200 € → dépôt de 150 € = 300 € de solde à jouer.",
  },
  {
    term: 'Bonus sticky',
    letter: 'B',
    category: 'bonus',
    definition:
      "Bonus non retirable : même après avoir rempli le wager, le montant du bonus reste sur le compte et n'est jamais converti en argent réel. Seuls les gains au-delà du wager sont retirables.",
  },

  // C
  {
    term: 'Cashback',
    letter: 'C',
    category: 'bonus',
    definition:
      "Remboursement d'un pourcentage (5-15 %) des pertes nettes sur une période (hebdomadaire, mensuelle). Crédité en argent réel sans wager sur les meilleurs programmes (Lucky8 10 % hebdo, Casinozer VIP 15 %).",
  },
  {
    term: 'Chargeback',
    letter: 'C',
    category: 'paiements',
    definition:
      'Procédure bancaire par laquelle un titulaire de carte conteste une transaction auprès de sa banque. Son usage répété sur les opérateurs de jeux entraîne généralement la clôture du compte joueur et peut déclencher un signalement anti-fraude.',
  },
  {
    term: 'Cluster Pays',
    letter: 'C',
    category: 'jeux',
    definition:
      "Mécanique de slot alternative aux paylines classiques. Les gains sont formés par des groupes (clusters) de symboles identiques adjacents. Populaire chez NetEnt (Finn's Golden Tavern, Aloha Cluster Pays).",
  },
  {
    term: 'Crash (jeu)',
    letter: 'C',
    category: 'jeux',
    definition:
      "Jeu Provably Fair où un multiplicateur monte progressivement jusqu'à 'crasher' à un moment aléatoire. Le joueur doit encaisser avant le crash. Popularisé par Stake, BC.Game, Rollbit.",
  },
  {
    term: 'Croupier en direct',
    letter: 'C',
    category: 'jeux',
    definition:
      'Jeu de table (blackjack, roulette, baccarat, poker) géré par un croupier humain filmé en studio HD, diffusé en streaming. Fournisseurs principaux : Evolution Gaming (~70 % du marché), Pragmatic Live, Playtech Live.',
  },
  {
    term: 'Curaçao GCB',
    letter: 'C',
    category: 'regulation',
    definition:
      'Gaming Control Board de Curaçao, régulateur historique du marché offshore depuis les années 1990. Modernisation du cadre en 2024 (LOK - Landsverordening op de Kansspelen). Licence de la majorité des opérateurs offshore acceptant la France.',
    source: 'gamingcontrolboard.cw',
  },

  // D
  {
    term: 'Dépôt minimum',
    letter: 'D',
    category: 'paiements',
    definition:
      "Montant le plus bas accepté par l'opérateur pour un premier dépôt ou un rechargement. Varie de 1 € (Winamax) à 20 € (la plupart des offshore). Impacte l'accessibilité pour les petits budgets.",
  },
  {
    term: 'DGOJ',
    letter: 'D',
    category: 'regulation',
    definition:
      'Dirección General de Ordenación del Juego, régulateur espagnol des jeux en ligne. Licence nécessaire pour opérer en Espagne (ex : PokerStars.es, 888.es).',
    source: 'ordenacionjuego.es',
  },

  // E
  {
    term: 'eCOGRA',
    letter: 'E',
    category: 'technique',
    definition:
      "eCommerce and Online Gaming Regulation and Assurance. Organisme indépendant d'audit et de certification des casinos en ligne, basé à Londres. Vérifie RTP, équité RNG, traitement des retraits.",
    source: 'ecogra.org',
  },
  {
    term: 'EPIS',
    letter: 'E',
    category: 'responsable',
    definition:
      "Système d'Information pour la Protection des Joueurs de la Commission des jeux de hasard belge. Fichier d'exclusion national applicable automatiquement à tous les opérateurs belges agréés.",
    source: 'gamingcommission.be',
  },
  {
    term: 'E-wallet',
    letter: 'E',
    category: 'paiements',
    definition:
      "Portefeuille électronique faisant l'intermédiaire entre votre banque et l'opérateur. Les plus répandus dans le casino en ligne : Skrill et Neteller (propriété de Paysafe Group). Délais de retrait : 1-24h.",
  },

  // F
  {
    term: 'FINIADA',
    letter: 'F',
    category: 'responsable',
    definition:
      "Fichier national des interdits de jeu géré par l'ANJ. Depuis déc. 2026, une inscription dans FINIADA s'applique automatiquement à tous les opérateurs agréés français simultanément.",
  },
  {
    term: 'Free spins',
    letter: 'F',
    category: 'bonus',
    definition:
      "Tours gratuits offerts sur une slot prédéfinie, souvent inclus dans un bonus de bienvenue. Les gains sont généralement soumis au wager du bonus associé. Valeur d'un spin : souvent 0,10 à 0,20 €.",
  },

  // G
  {
    term: 'GAFI',
    letter: 'G',
    category: 'regulation',
    definition:
      "Groupe d'Action Financière (FATF en anglais). Organisme intergouvernemental qui édicte les normes internationales anti-blanchiment. Ses recommandations s'appliquent aux opérateurs de jeux sous licence Curaçao, MGA, Anjouan.",
    source: 'fatf-gafi.org',
  },
  {
    term: 'GAMSTOP',
    letter: 'G',
    category: 'responsable',
    definition:
      "Fichier d'auto-exclusion national britannique (obligatoire UKGC depuis 2020). Une inscription s'applique à tous les opérateurs UKGC pour 6 mois, 1 an ou 5 ans.",
    source: 'gamstop.co.uk',
  },
  {
    term: 'Game show',
    letter: 'G',
    category: 'jeux',
    definition:
      'Catégorie de live casino inspirée des émissions TV. Les références Evolution : Crazy Time (roue géante à bonus, RTP 96,08 %), Monopoly Live, Lightning Roulette, Deal or No Deal Live.',
  },

  // H
  {
    term: 'Hash (Provably Fair)',
    letter: 'H',
    category: 'technique',
    definition:
      "Empreinte cryptographique (SHA-256 typiquement) générée par la combinaison server seed + client seed + nonce. Vérifiable a posteriori pour garantir l'équité du résultat d'un jeu Provably Fair.",
  },
  {
    term: 'Hit frequency',
    letter: 'H',
    category: 'jeux',
    definition:
      'Fréquence moyenne à laquelle un spin de slot génère un gain (quelconque). Varie de 20 % (variance très haute) à 40 % (variance faible). Indicateur de confort de jeu plus parlant que le RTP seul.',
  },
  {
    term: 'House edge',
    letter: 'H',
    category: 'jeux',
    definition:
      'Avantage mathématique de la maison. Inverse du RTP : house edge = 100 % - RTP. Blackjack stratégie de base : 0,5 %. Slots moyennes : 4 %. Roulette européenne : 2,7 %. Roulette américaine : 5,26 %.',
  },

  // I
  {
    term: 'Infinite Blackjack',
    letter: 'I',
    category: 'jeux',
    definition:
      "Variante live d'Evolution Gaming permettant à un nombre illimité de joueurs de jouer sur la même main initiale du croupier. Chaque joueur décide individuellement de sa stratégie. RTP 99,51 % avec stratégie de base.",
  },

  // J
  {
    term: 'Jackpot progressif',
    letter: 'J',
    category: 'jeux',
    definition:
      "Jackpot qui s'alimente par une fraction (1-5 %) de chaque mise jouée sur la slot, sur l'ensemble du réseau de casinos. Jackpots réseau connus : Mega Moolah, Mega Fortune. Le RTP 'hors jackpot' descend à 92-94 %.",
  },

  // K
  {
    term: 'KYC',
    letter: 'K',
    category: 'paiements',
    definition:
      "Know Your Customer. Vérification d'identité obligatoire imposée par AMLD5. Documents classiques : pièce d'identité, justificatif de domicile < 3 mois, preuve du moyen de paiement. Délai : 2h à 72h selon l'opérateur.",
  },
  {
    term: 'KYC différé',
    letter: 'K',
    category: 'paiements',
    definition:
      "Politique des opérateurs crypto-first permettant de jouer sans KYC tant qu'un seuil cumulé (dépôts + retraits) n'est pas atteint. Exemples : Stake 2 BTC, BC.Game 3 BTC, Casinozer 2 000 €.",
  },

  // L
  {
    term: 'LCB',
    letter: 'L',
    category: 'regulation',
    definition:
      "Lutte Contre le Blanchiment. Ensemble des obligations françaises de surveillance des flux financiers, dérivées de l'AMLD5. Impose aux banques et opérateurs de signaler les transactions suspectes à Tracfin.",
  },
  {
    term: 'Live casino',
    letter: 'L',
    category: 'jeux',
    definition:
      "Catégorie de jeux de table avec croupier humain filmé en studio HD, en direct. Contrairement aux RNG, les résultats proviennent de cartes physiques ou d'une roulette mécanique. RTP généralement > 97 %.",
  },

  // M
  {
    term: 'Matchup (versus)',
    letter: 'M',
    category: 'jeux',
    definition:
      'Comparaison structurée entre deux opérateurs sur un ensemble de critères définis (bonus, wager, retraits, support, VIP…). Format éditorial spécifique qui décompose la différence terme à terme.',
  },
  {
    term: 'Megaways',
    letter: 'M',
    category: 'jeux',
    definition:
      "Mécanique de slot développée par Big Time Gaming. Le nombre de symboles par rouleau varie à chaque spin, générant jusqu'à 117 649 façons de gagner. Exemples : Bonanza, Extra Chilli, Big Bass Megaways.",
  },
  {
    term: 'MGA Malte',
    letter: 'M',
    category: 'regulation',
    definition:
      'Malta Gaming Authority, régulateur européen de référence. Impose la séparation des fonds joueurs, audits semestriels, procédure de litige avec arbitrage européen. Licences restrictives pour la France depuis 2022.',
    source: 'mga.org.mt',
  },
  {
    term: 'Modérateur de jeu',
    letter: 'M',
    category: 'responsable',
    definition:
      'Outil de jeu responsable imposé par la loi 3 août 2026 aux opérateurs ANJ : fige le compte pour 24h à 30 jours sur activation en un clic, sans possibilité de réactivation anticipée.',
  },

  // N
  {
    term: 'NetEnt',
    letter: 'N',
    category: 'jeux',
    definition:
      "Fournisseur suédois de jeux de casino (propriété d'Evolution AB depuis 2020). Slots référentes : Starburst, Gonzo's Quest, Mega Joker (RTP 99 %), Blood Suckers (RTP 98 %). Coté Nasdaq Stockholm (via Evolution).",
  },
  {
    term: 'Nolimit City',
    letter: 'N',
    category: 'jeux',
    definition:
      'Fournisseur suédois, spécialiste des slots haute volatilité (San Quentin xWays, Tombstone RIP, Mental). RTP souvent 96-96,5 %. Racheté par Evolution en 2022.',
  },
  {
    term: 'Non-sticky (bonus)',
    letter: 'N',
    category: 'bonus',
    definition:
      "Bonus qui se convertit entièrement en argent réel retirable après avoir rempli le wager. S'oppose au bonus sticky où seuls les gains au-delà du wager sont retirables. Format plus favorable au joueur.",
  },

  // O
  {
    term: 'Originals (jeux)',
    letter: 'O',
    category: 'jeux',
    definition:
      'Jeux propriétaires développés en interne par un opérateur (Stake Originals, BC.Game Originals, Rollbit). Typiquement Provably Fair, avec RTP affiché 97-99 %. Exemples : Plinko, Mines, Dice, Crash.',
  },

  // P
  {
    term: 'Paylines',
    letter: 'P',
    category: 'jeux',
    definition:
      "Lignes prédéfinies sur une slot le long desquelles les symboles identiques forment un gain. Typiquement 10 à 50 paylines sur les slots classiques. Remplacées par les 'ways' ou clusters sur les formats modernes.",
  },
  {
    term: 'PaySafeCard',
    letter: 'P',
    category: 'paiements',
    definition:
      'Carte prépayée rechargeable dans les points de vente physiques (bureaux de tabac, stations-service). Achetée en cash, utilisée comme dépôt anonyme sur les opérateurs. Retrait impossible sur la carte — remboursement par virement SEPA.',
  },
  {
    term: 'PBJ',
    letter: 'P',
    category: 'regulation',
    definition:
      "Produit Brut des Jeux. Indicateur officiel ANJ équivalent au chiffre d'affaires brut du secteur (mises - gains restitués, hors bonus). Marché français en ligne 2026 : ~2,2 Mds € (sport + hippique + poker).",
  },
  {
    term: 'Plinko',
    letter: 'P',
    category: 'jeux',
    definition:
      'Jeu Provably Fair inspiré de The Price is Right : une bille tombe à travers une pyramide de piquets, atterrit dans un slot multiplicateur. Popularisé par Stake. RTP affiché généralement 97-99 %.',
  },
  {
    term: 'Provably Fair',
    letter: 'P',
    category: 'technique',
    definition:
      "Système cryptographique permettant à chaque joueur de vérifier a posteriori l'équité du résultat d'un jeu. Utilise server seed + client seed + nonce hachés via SHA-256. Vérifiable sur la blockchain chez les crypto-casinos.",
  },

  // R
  {
    term: 'Rakeback',
    letter: 'R',
    category: 'bonus',
    definition:
      "Remboursement d'un pourcentage (typiquement 5-10 %) de la commission (rake) prélevée par l'opérateur sur les mises, crédité en continu en argent réel sans wager. Format central chez Rollbit et Shuffle.",
  },
  {
    term: 'Reverse withdrawal',
    letter: 'R',
    category: 'paiements',
    definition:
      "Règle imposée par AMLD5 : un retrait doit se faire prioritairement sur la méthode utilisée pour déposer, au moins jusqu'au montant déposé. Au-delà, virement SEPA généralement possible après KYC renforcé.",
  },
  {
    term: 'RNG',
    letter: 'R',
    category: 'technique',
    definition:
      "Random Number Generator. Algorithme certifié (eCOGRA, iTech Labs, GLI) générant les résultats aléatoires des slots et jeux RNG. Audité annuellement pour garantir l'équité statistique.",
  },
  {
    term: 'Rollover',
    letter: 'R',
    category: 'bonus',
    definition:
      'Synonyme anglais de wager. Condition de mise à satisfaire avant de pouvoir retirer un bonus. Exprimé en multiple (ex : 35× bonus) ou parfois en multiple du dépôt + bonus (plus contraignant).',
  },
  {
    term: 'Roulette européenne',
    letter: 'R',
    category: 'jeux',
    definition:
      'Variante de la roulette avec 37 cases (0-36), un seul zéro. House edge : 2,7 %. Format standard sur les casinos européens. La version française (même roue, mises La Partage) réduit le house edge à 1,35 % sur les mises simples.',
  },
  {
    term: 'Roulette américaine',
    letter: 'R',
    category: 'jeux',
    definition:
      'Variante avec 38 cases (0, 00, 1-36), deux zéros. House edge : 5,26 % — quasiment le double de la roulette européenne. À éviter pour un joueur stratégique, sauf si seule option disponible.',
  },
  {
    term: 'RTP',
    letter: 'R',
    category: 'technique',
    definition:
      "Return To Player. Taux de retour théorique d'un jeu sur des millions de tours. Une slot RTP 96 % redistribue en moyenne 96 € pour 100 € misés. Indicateur de long terme, ne garantit rien sur une session courte.",
  },

  // S
  {
    term: 'Scatter',
    letter: 'S',
    category: 'jeux',
    definition:
      "Symbole spécial d'une slot qui déclenche un bonus (free spins, bonus round) quand un certain nombre apparaît sur les rouleaux (généralement 3+), indépendamment des paylines.",
  },
  {
    term: 'SEPA Instant',
    letter: 'S',
    category: 'paiements',
    definition:
      'Single Euro Payments Area Instant Credit Transfer. Protocole européen de virement en moins de 10 secondes, 24h/24. Opérationnel chez Betclic pour les retraits < 15 min. Supporté par la majorité des banques françaises depuis 2022.',
  },
  {
    term: 'Sticky (bonus)',
    letter: 'S',
    category: 'bonus',
    definition:
      'Voir Bonus sticky. Bonus qui reste sur le compte et ne se convertit jamais en argent retirable — seuls les gains au-delà du wager le sont.',
  },
  {
    term: 'Surrender (blackjack)',
    letter: 'S',
    category: 'jeux',
    definition:
      "Option permettant d'abandonner une main et récupérer la moitié de la mise. Mathématiquement optimal sur 16 vs 9/10/As et 15 vs 10. Disponible uniquement sur le blackjack américain.",
  },

  // T
  {
    term: 'Tournoi slots',
    letter: 'T',
    category: 'jeux',
    definition:
      'Compétition entre joueurs sur des slots éligibles pendant une période donnée. Classement sur ratio gain/mise. Cagnottes réparties sur le top N des participants. Format phare de Banzai Slots (quotidien).',
  },
  {
    term: 'TRC20 (USDT)',
    letter: 'T',
    category: 'paiements',
    definition:
      'Version du stablecoin USDT émise sur la blockchain TRON. Retraits quasi-instantanés (30 secondes) et frais réseau minimes (< 1 $). Format privilégié pour les retraits crypto rapides chez Stake, BC.Game, Rollbit.',
  },

  // U
  {
    term: 'UKGC',
    letter: 'U',
    category: 'regulation',
    definition:
      "UK Gambling Commission. Régulateur britannique, l'un des plus exigeants au monde. Impose GAMSTOP pour l'auto-exclusion, vérification KYC stricte, limites de dépôt par défaut. Licence la plus recherchée par les joueurs soucieux de protection.",
    source: 'gamblingcommission.gov.uk',
  },

  // V
  {
    term: 'Variance',
    letter: 'V',
    category: 'jeux',
    definition:
      "Synonyme de volatilité. Mesure l'écart entre la fréquence des gains et leur taille. Variance faible : gains fréquents et modestes. Variance haute : gains rares mais potentiellement énormes. Échelle typique 1/5 ou 1/10.",
  },
  {
    term: 'VIP (programme)',
    letter: 'V',
    category: 'bonus',
    definition:
      "Programme de fidélité structuré en niveaux (typiquement 3 à 6), avec avantages progressifs : cashback, gestionnaire dédié, plafonds de retrait relevés, cadeaux. Exemple : Casinozer Cyber-City 6 niveaux, cashback jusqu'à 15 %.",
  },
  {
    term: 'Volatilité',
    letter: 'V',
    category: 'jeux',
    definition:
      'Voir Variance. Terme synonyme utilisé indifféremment par les studios et les comparateurs.',
  },

  // W
  {
    term: 'Wager',
    letter: 'W',
    category: 'bonus',
    definition:
      'Condition de mise imposée à un bonus. Exprimée en multiple du bonus (ex : 35× sur bonus 100 € = 3 500 € à miser) ou du dépôt + bonus (plus contraignant). Plus bas = plus facile à transformer en argent réel.',
  },
  {
    term: 'Wager-free (sans wager)',
    letter: 'W',
    category: 'bonus',
    definition:
      "Bonus ou gains crédités directement sur le solde argent réel, retirables sans condition de mise supplémentaire. Format rare : 100 FS sans wager à l'inscription de Casinozer, Rakeback Rollbit, cashback Lucky8.",
  },
  {
    term: 'Wild',
    letter: 'W',
    category: 'jeux',
    definition:
      "Symbole 'joker' d'une slot qui substitue n'importe quel symbole régulier pour compléter une combinaison gagnante (sauf les scatters). Variantes : expanding wild, sticky wild, walking wild.",
  },
  {
    term: 'Winamax',
    letter: 'W',
    category: 'regulation',
    definition:
      'Opérateur français agréé ANJ (poker + paris sportifs + hippique), leader du poker en ligne français (~50 % de parts de marché). Fondé en 2009. Propose une des meilleures apps mobiles du marché (notée 4,7/5 iOS).',
    source: 'winamax.fr',
  },
]

const CATEGORIES_FR: Record<Term['category'], string> = {
  bonus: 'Bonus',
  jeux: 'Jeux',
  paiements: 'Paiements',
  regulation: 'Réglementation',
  technique: 'Technique',
  responsable: 'Jeu responsable',
}

function slugify(term: string): string {
  return term
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w]+/g, '-')
    .replace(/^-|-$/g, '')
}

export default async function LexiquePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const isFr = locale === 'fr'

  const letters = Array.from(new Set(TERMS.map((t) => t.letter))).sort()
  const byLetter = new Map<string, Term[]>()
  for (const t of TERMS) {
    const arr = byLetter.get(t.letter) || []
    arr.push(t)
    byLetter.set(t.letter, arr)
  }

  const schemaTermSet = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: isFr ? 'Lexique du casino en ligne' : 'Online casino lexicon',
    hasDefinedTerm: TERMS.map((t) => ({
      '@type': 'DefinedTerm',
      '@id': `#${slugify(t.term)}`,
      name: t.term,
      description: t.definition,
      inDefinedTermSet: isFr ? 'Lexique du casino en ligne' : 'Online casino lexicon',
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaTermSet) }}
      />
      <Breadcrumbs
        items={[
          { label: isFr ? 'Accueil' : 'Home', href: '/' },
          { label: isFr ? 'Lexique' : 'Lexicon' },
        ]}
      />

      <section className="pb-2 pt-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <div className="mb-4 inline-flex items-center gap-[9px] font-mono text-[11.5px] uppercase tracking-[0.14em] text-green before:h-px before:w-[22px] before:bg-gold before:content-['']">
            {isFr
              ? `${TERMS.length} termes définis · 2027`
              : `${TERMS.length} terms defined · 2027`}
          </div>
          <h1 className="mb-[18px] font-serif text-[clamp(30px,4.2vw,46px)] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
            {isFr ? (
              <>
                Lexique du <em className="italic text-green">casino en ligne</em>
              </>
            ) : (
              <>
                Online <em className="italic text-green">casino</em> lexicon
              </>
            )}
          </h1>
          <p className="m-0 max-w-[68ch] text-[17px] leading-[1.55] text-ink-2">
            {isFr
              ? `${TERMS.length} termes techniques, réglementaires, paiements, jeux et jeu responsable. Chaque définition est courte, précise, sourcée quand une autorité ou un régulateur l'encadre.`
              : `${TERMS.length} technical, regulatory, payment, games and responsible gambling terms. Each definition is short, precise, sourced when an authority or regulator oversees it.`}
          </p>
        </div>
      </section>

      {/* A-Z navigation */}
      <section className="sticky top-0 z-10 border-y border-line bg-bg-sunken py-3">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <nav
            className="flex flex-wrap gap-2"
            aria-label={isFr ? 'Navigation A-Z' : 'A-Z navigation'}
          >
            {letters.map((l) => (
              <a
                key={l}
                href={`#letter-${l}`}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface font-mono text-[13px] font-bold text-ink hover:border-green hover:text-green"
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Terms */}
      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          {letters.map((l) => {
            const termsForLetter = byLetter.get(l) || []
            return (
              <div key={l} id={`letter-${l}`} className="mb-10 scroll-mt-20">
                <h2 className="mb-5 font-serif text-[clamp(28px,3.4vw,38px)] font-semibold text-green">
                  {l}
                </h2>
                <div className="space-y-5">
                  {termsForLetter.map((t) => (
                    <div
                      key={t.term}
                      id={slugify(t.term)}
                      className="scroll-mt-20 rounded-lg border border-line bg-surface p-5"
                    >
                      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
                        <h3 className="font-serif text-[20px] font-semibold text-ink">{t.term}</h3>
                        <span className="bg-ink/5 shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-ink-3">
                          {CATEGORIES_FR[t.category]}
                        </span>
                      </div>
                      <p className="m-0 text-[15px] leading-[1.6] text-ink-2">{t.definition}</p>
                      {t.source && (
                        <p className="mt-2 font-mono text-[11.5px] text-ink-3">
                          {isFr ? 'Source officielle : ' : 'Official source: '}
                          <a
                            href={`https://${t.source}`}
                            className="text-green hover:underline"
                            target="_blank"
                            rel="noopener"
                          >
                            {t.source}
                          </a>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
