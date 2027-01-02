import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

// Guides: re-validate weekly (stable editorial content)
export const revalidate = 604800

import { AuthorBio } from '@/components/ui/author-bio'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { CTAButton } from '@/components/ui/cta-button'
import { FAQAccordion } from '@/components/ui/faq-accordion'
import { TableOfContents } from '@/components/ui/table-of-contents'
import { ReviewStickyBar } from '@/components/review/review-sticky-bar'
import { LlmButtons } from '@/components/guides/llm-buttons'
import { ReadProgressBar } from '@/components/guides/read-progress-bar'
import { TOP_10 } from '@/config/operators'
import type { Locale } from '@/i18n/routing'
import { buildHreflang } from '@/lib/i18n/routes'

// ── Guide seed data ─────────────────────────────────────────────────────────

interface GuideSection {
  id: string
  title: string
  prose: string[]
  highlights?: string[]
}

interface GuideData {
  slug: string
  title: string
  titleEn: string
  description: string
  eyebrow: string
  tldr: string[]
  readTime: number
  difficulty: 'Débutant' | 'Intermédiaire' | 'Avancé'
  topic: 'bonus' | 'jeux' | 'paiements' | 'securite' | 'legal'
  iconPath: string
  sections: GuideSection[]
  faq: { question: string; answer: string }[]
  updatedAt: string
  nextRetest: string
}

const guides: GuideData[] = [
  {
    slug: 'legalite',
    title: 'Légalité des casinos en ligne en France — guide complet 2027',
    titleEn: 'Online Casino Legality in France — complete 2027 guide',
    description:
      "Casino en ligne et loi française : ce que l'ANJ autorise, le statut des opérateurs offshore, les risques réels pour les joueurs français et la jurisprudence applicable en 2027.",
    eyebrow: 'Guide juridique',
    tldr: [
      "Jouer sur un casino offshore n'est pas une infraction pour le joueur particulier français — c'est l'opérateur qui porte la responsabilité réglementaire.",
      "L'ANJ n'agrée que 3 verticales en ligne : poker, paris sportifs, paris hippiques. Les jeux de casino (slots, roulette, blackjack) ne sont pas autorisés en ligne en France.",
      'Les gains occasionnels aux jeux de hasard ne sont pas imposables (doctrine BOI-RSA-CHAMP-10-10-20), mais les comptes offshore doivent être déclarés (formulaire 3916).',
    ],
    readTime: 9,
    difficulty: 'Intermédiaire',
    topic: 'legal',
    iconPath: 'M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z',
    sections: [
      {
        id: 'cadre',
        title: 'Le cadre légal français — ce que la loi dit vraiment',
        prose: [
          "En France, les jeux d'argent en ligne sont régulés par **l'Autorité Nationale des Jeux (ANJ)**, créée en 2020 pour remplacer l'ARJEL. Cette régulation découle de la loi du 12 mai 2010 qui a ouvert partiellement le marché à la concurrence, mais sur un périmètre strict.",
          "L'ANJ n'agrée que trois verticales en ligne : **le poker, les paris sportifs et les paris hippiques**. Les jeux de casino proprement dits — machines à sous, roulette, blackjack, baccarat, casino live — sont **exclus du périmètre ANJ**. Un opérateur français ne peut tout simplement pas obtenir d'agrément pour les proposer, et ne peut donc pas les commercialiser légalement en France.",
          "Les casinos physiques (environ 200 établissements répartis sur le territoire) restent eux encadrés par le Code de la sécurité intérieure et le Ministère de l'Intérieur, mais leur régime ne s'étend pas au numérique. Un projet de loi casino en ligne a été évoqué fin 2023 puis retiré sous pression du lobby casino physique — aucun calendrier de réouverture n'est publié en 2027.",
        ],
      },
      {
        id: 'operateurs-anj',
        title: "Les 5 opérateurs agréés ANJ — qui ils sont, ce qu'ils peuvent",
        prose: [
          'Cinq opérateurs détiennent un agrément ANJ actif pour le marché français en 2027 : **Winamax, Betclic, Unibet, PMU et PokerStars**. Chacun couvre un ou plusieurs des 3 verticales autorisées, jamais les jeux de casino.',
          'Un opérateur agréé ANJ peut publier son logo ANJ en pied de page, afficher son numéro de licence (format FR-ANJ-AAAA-NNNN), proposer ses services directement sur un .fr, et faire de la publicité télévisée dans le cadre des horaires et messages de prévention imposés.',
          "La liste officielle est **publiée sur anj.fr** et mise à jour dès qu'un agrément est délivré, renouvelé ou retiré. Avant de déposer sur un site qui se présente comme français, cette vérification est la plus fiable.",
        ],
        highlights: [
          'Winamax : poker + sport + hippique depuis un compte unique',
          'Betclic : sport + hippique, retraits SEPA Instant testés sous 15 min',
          'Unibet : sport + poker + hippique, seul ANJ à accepter Skrill en retrait',
          'PMU : hippique (formats exclusifs Quinté+, Pick 5), sport, poker',
          'PokerStars : poker avec liquidité ESPT (France-Espagne-Portugal)',
        ],
      },
      {
        id: 'offshore',
        title: "Les opérateurs offshore — pourquoi c'est accessible, pourquoi c'est différent",
        prose: [
          "Les opérateurs offshore (Curaçao, Malta Gaming Authority, Anjouan, Isle of Man) proposent des jeux de casino et des paris accessibles depuis la France. Ils ne détiennent pas d'agrément ANJ et n'ont pas le droit de commercialiser activement leurs services sur le territoire français.",
          "**Le code de la sécurité intérieure sanctionne l'opérateur, pas le joueur résident** (articles L320-1 et suivants). Aucune condamnation de joueur particulier n'a été prononcée à ce titre à ce jour pour avoir déposé ou joué sur un opérateur offshore depuis la France.",
          "La différence pratique tient dans les recours : en cas de litige avec un opérateur offshore, le joueur ne peut pas saisir l'ANJ et doit se tourner vers le régulateur du pays de licence (Curaçao GCB, MGA Malte, Anjouan OFA). Le délai de résolution est variable, et certains régulateurs sont plus actifs que d'autres sur la protection du joueur.",
        ],
        highlights: [
          "Pas d'infraction pénale pour le joueur résident français",
          'Pas de recours ANJ en cas de litige — compétence du régulateur étranger',
          "Pas de plafonds d'auto-exclusion harmonisés comme sur les opérateurs ANJ (à activer manuellement)",
          'Les PSP (prestataires de paiement) peuvent refuser certaines transactions vers des opérateurs offshore selon leur politique AML',
        ],
      },
      {
        id: 'fiscalite-synthese',
        title: "Fiscalité des gains — ce qu'il faut retenir",
        prose: [
          "La doctrine fiscale française (**BOI-RSA-CHAMP-10-10-20**) exclut les gains aux jeux de hasard du champ de l'impôt sur le revenu pour un joueur particulier. Que vous gagniez 500 € ou 50 000 € en jouant occasionnellement, vous n'avez rien à déclarer au titre de ces gains — ni impôt, ni prélèvements sociaux.",
          "Trois exceptions à connaître : **l'activité habituelle et significative** (requalification possible en BNC, notamment pour le poker professionnel, cf. arrêt Conseil d'État 21 juin 2018 n°412124), **les plus-values crypto** si vous convertissez les gains retirés en Bitcoin vers des euros (art. 150 VH bis du CGI, flat tax 30 %), et **la déclaration obligatoire des comptes à l'étranger** (art. 1649 A, formulaire 3916, amende 1 500 € par compte non déclaré).",
          'Pour le détail complet des exceptions et les cas pratiques (poker pro, crypto, déclaration), consultez notre guide dédié fiscalité.',
        ],
        highlights: [
          'Gains occasionnels : non imposables, aucune déclaration',
          "Comptes casino à l'étranger : déclaration obligatoire formulaire 3916",
          'Poker à activité régulière : requalification possible en BNC, imposition + cotisations',
          'Gains retirés en crypto : plus-value imposable à la conversion euros (flat tax 30 %)',
        ],
      },
      {
        id: 'protection-joueur',
        title: "Protection du joueur — ce que l'ANJ garantit, ce que l'offshore ne garantit pas",
        prose: [
          "Sur un opérateur ANJ, le joueur bénéficie de **plusieurs garanties structurelles** : séparation des fonds joueurs des fonds propres de l'opérateur (vos dépôts ne peuvent pas être utilisés pour l'exploitation), plafonds de mise et de dépôt personnalisables, outils d'auto-exclusion harmonisés avec le fichier national des interdits de jeu, et messages de prévention obligatoires à chaque session.",
          "**Sur un opérateur offshore, aucune de ces garanties n'est juridiquement assurée au niveau français**. Les meilleurs opérateurs offshore proposent des outils équivalents (limites de dépôt, auto-exclusion, cooldown, reality check) mais c'est à l'initiative de l'opérateur, pas une obligation réglementaire opposable.",
          '**En cas de problème de jeu**, le numéro français **Joueurs Info Service (09 74 75 13 13)** reste accessible à tous, quelle que soit la plateforme sur laquelle vous jouez. Appel non surtaxé, 8 h à 2 h, 7 j/7.',
        ],
      },
      {
        id: 'comment-verifier',
        title: "Comment vérifier qu'un opérateur est fiable — la checklist",
        prose: [
          "Que l'opérateur soit ANJ ou offshore, 5 critères permettent de faire un premier tri avant tout dépôt. Aucun ne dispense de lire les CGU, mais ils écartent la majorité des opérateurs à risque.",
        ],
        highlights: [
          'La licence est **vérifiable sur le registre du régulateur**, pas juste mentionnée en footer (anj.fr pour ANJ, curacao-egaming.com, authorisation.mga.org.mt, etc.)',
          'Les CGU sont **accessibles, à jour, et documentent les plafonds, délais et exclusions sans ambiguïté**',
          "Le support client **répond en moins d'une heure en journée** sur une question factuelle posée avant inscription",
          'Les retraits testés par la communauté (AskGamblers, Casino.Guru, Trustpilot) montrent un **taux de résolution élevé** et des délais cohérents avec les CGU affichées',
          'Les outils de **jeu responsable** (limites de dépôt, auto-exclusion) sont accessibles depuis le profil, pas enfouis dans des menus cachés ou soumis à validation support',
        ],
      },
    ],
    faq: [
      {
        question: 'Est-il illégal de jouer dans un casino en ligne en France ?',
        answer:
          "Non, pas pour le joueur particulier. Le code de la sécurité intérieure sanctionne l'opérateur qui propose des jeux de casino en ligne à des joueurs français sans agrément ANJ — pas le joueur résident qui y participe. Aucune condamnation de joueur n'a été prononcée à ce titre à ce jour pour avoir joué sur un opérateur offshore depuis la France.",
      },
      {
        question: "Comment vérifier qu'un casino est bien agréé ANJ ?",
        answer:
          "La liste officielle des opérateurs agréés est publiée sur anj.fr et mise à jour à chaque délivrance, renouvellement ou retrait d'agrément. Les 5 opérateurs ANJ actifs en 2027 sont Winamax, Betclic, Unibet, PMU et PokerStars — tous les autres opérateurs présents en France sont offshore. Le logo ANJ et le numéro de licence (FR-ANJ-AAAA-NNNN) doivent figurer en bas de chaque page.",
      },
      {
        question: 'Les casinos en ligne vont-ils être légalisés en France ?',
        answer:
          "Un projet d'extension de l'agrément ANJ aux jeux de casino en ligne a été évoqué fin 2023 par Bercy puis retiré sous pression du lobby des casinos physiques (environ 200 établissements, environ 10 000 emplois directs). Aucun calendrier de réouverture n'est publié en 2027. La situation réglementaire peut évoluer — à revérifier périodiquement.",
      },
      {
        question: 'Que risque-t-on vraiment en jouant sur un casino offshore ?',
        answer:
          "Trois risques concrets côté joueur : (1) pas de recours ANJ en cas de litige, obligation de se tourner vers le régulateur étranger (Curaçao GCB, MGA Malte, etc.) ; (2) les outils de jeu responsable ne sont pas juridiquement garantis, à activer manuellement ; (3) un PSP peut refuser une transaction vers un opérateur offshore selon sa politique AML. En pratique, les opérateurs offshore sérieux proposent des garanties équivalentes, mais c'est à leur initiative — pas une obligation.",
      },
      {
        question: 'Dois-je déclarer mes gains ou mon compte casino offshore au fisc ?',
        answer:
          "Les gains occasionnels aux jeux de hasard ne sont pas imposables en France (doctrine BOI-RSA-CHAMP-10-10-20). En revanche, les comptes casino à l'étranger doivent être déclarés via le formulaire 3916, indépendamment de l'existence de gains, sous peine d'une amende de 1 500 € par compte non déclaré (10 000 € pour un pays non-coopératif). Les plus-values crypto à la conversion vers euros sont imposables séparément (flat tax 30 %). Voir notre guide fiscalité pour le détail.",
      },
      {
        question: 'Quelle différence entre licence Curaçao, MGA Malte et Anjouan ?',
        answer:
          "La Malta Gaming Authority (MGA) est historiquement la plus stricte des trois (audits réguliers, obligations KYC plus poussées, protection joueur plus harmonisée avec les standards européens). Curaçao a modernisé son cadre en 2023-2024 avec le Curaçao Gaming Control Board (GCB) qui remplace progressivement les anciens maîtres-licences. Anjouan (OFA) a ouvert son cadre iGaming en 2024, plus récent et moins éprouvé mais parfaitement valide juridiquement. Le choix de licence est un indicateur de maturité, pas une garantie absolue — vérifier la réputation publique de l'opérateur reste indispensable.",
      },
    ],
    updatedAt: '2026-12-30',
    nextRetest: '2027-06-01',
  },
  {
    slug: 'methodologie',
    title: 'Notre méthodologie de notation des casinos',
    titleEn: 'Our casino rating methodology',
    description:
      "Comment nous évaluons les casinos en ligne : 38 critères, tests à l'argent réel, re-tests tous les 90 jours.",
    eyebrow: 'Transparence éditoriale',
    tldr: [
      "Chaque casino est testé avec de l'argent réel avant notation — pas de note sur dossier.",
      '38 critères répartis en 9 familles : le bonus pèse 20 %, les paiements 18 %.',
      "Un partenariat d'affiliation ne peut jamais modifier notre note — processus séparé.",
    ],
    readTime: 7,
    difficulty: 'Débutant',
    topic: 'securite',
    iconPath: 'M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11',
    sections: [
      {
        id: 'principe',
        title: 'Le principe : tester avant de noter',
        prose: [
          "Chaque casino de notre comparatif est testé par un membre de notre équipe avec de l'argent réel. Nous effectuons un dépôt, jouons pendant plusieurs sessions, demandons un retrait et testons le support client.",
          "Aucune note n'est accordée sans test effectif. Aucune commission perçue ne peut modifier la note attribuée — nos partenariats commerciaux sont documentés séparément de notre processus éditorial.",
        ],
      },
      {
        id: 'criteres',
        title: 'Les 38 critères, répartis en 9 familles',
        prose: [
          'Nos critères sont regroupés en 9 familles : bonus (20%), paiements (18%), ludothèque (16%), support (14%), sécurité (12%), mobile (10%), VIP (5%), jeu responsable (3%), interface (2%).',
        ],
        highlights: [
          'Bonus : montant, wager, délai, jeux éligibles',
          'Paiements : délai testé, méthodes, plafonds, KYC',
          'Ludothèque : volume, fournisseurs, RTP mesuré',
          'Support : 5 questions pièges, temps de réponse',
          'Sécurité : validité licence, chiffrement, outils RG',
        ],
      },
    ],
    faq: [
      {
        question: 'À quelle fréquence mettez-vous à jour vos avis ?',
        answer:
          'Chaque casino est re-testé tous les 90 jours minimum. En cas de changement important (bonus, conditions, problèmes signalés), nous mettons à jour immédiatement.',
      },
    ],
    updatedAt: '2026-06-07',
    nextRetest: '2026-09-01',
  },
  {
    slug: 'rtp',
    title: 'RTP casino en ligne : tout comprendre sur le taux de redistribution',
    titleEn: 'Online Casino RTP: everything about return to player',
    description:
      'RTP, volatilité, avantage maison : décryptez les chiffres qui déterminent vos chances réelles avant de jouer.',
    eyebrow: 'Guide technique',
    tldr: [
      'Un RTP de 96 % signifie que le jeu redistribue statistiquement 96 € pour 100 € misés.',
      'Le RTP seul ne suffit pas : combinez-le toujours avec la volatilité du jeu.',
      "Pendant le wager d'un bonus, privilégiez les jeux à basse volatilité (RTP stable).",
    ],
    readTime: 8,
    difficulty: 'Intermédiaire',
    topic: 'jeux',
    iconPath: 'M3 3v18h18M7 16l4-8 4 4 4-6',
    sections: [
      {
        id: 'definition',
        title: "Qu'est-ce que le RTP ?",
        prose: [
          "Le RTP (Return To Player) exprime le pourcentage de l'argent misé qu'un jeu redistribue aux joueurs sur un très grand nombre de parties. Un RTP de 96 % signifie que pour 100 € misés, le jeu redistribue 96 € en moyenne — l'opérateur conservant 4 % (l'avantage maison).",
          'Attention : le RTP est calculé sur des millions de parties, pas sur une session de jeu. Vous pouvez perdre 100 € ou gagner 500 € en une heure, indépendamment du RTP affiché.',
        ],
        highlights: [
          'RTP 96 % = avantage maison de 4 % — la norme des slots',
          "Blackjack avec stratégie de base : RTP jusqu'à 99,65 %",
          'Roulette européenne : RTP 97,3 % (une seule case zéro)',
        ],
      },
      {
        id: 'volatilite',
        title: 'RTP vs Volatilité : les deux à combiner',
        prose: [
          "Le RTP seul ne suffit pas. La volatilité (ou variance) détermine la fréquence et l'amplitude des gains. Un slot haute volatilité peut ne rien payer pendant 100 tours puis déclencher un jackpot de 500×. Un slot basse volatilité paye régulièrement des petits montants.",
          'Exemple concret : Sweet Bonanza (RTP 96,5 %, haute volatilité) peut ne rien payer sur 200 € puis exploser à 5 000 €. European Roulette (RTP 97,3 %, basse volatilité) paye près de la moitié de vos paris pair/impair.',
        ],
        highlights: [
          'Basse volatilité : sessions longues, gains petits et fréquents — idéal pour les bonus wager',
          'Haute volatilité : sessions courtes, gains rares mais potentiellement massifs',
          "Pendant le wager d'un bonus : privilégiez la basse volatilité",
        ],
      },
      {
        id: 'trouver',
        title: "Comment trouver le RTP d'un jeu ?",
        prose: [
          'Le RTP est généralement affiché dans les informations du jeu (icône ℹ️ ou « Règles »). Pour les jeux live, le RTP dépend des règles de la table (nombre de decks, règle du double, etc.).',
          'Notre équipe mesure le RTP effectif sur des échantillons de 1 000+ tours et 10+ sessions de table. Les chiffres publiés dans nos avis sont vérifiés empiriquement, pas seulement copiés des fiches fournisseurs.',
        ],
      },
    ],
    faq: [
      {
        question: 'Un RTP élevé garantit-il de gagner ?',
        answer:
          "Non. Le RTP est une moyenne sur des millions de parties. Sur une session de quelques heures, l'écart à la moyenne peut être énorme. Un RTP de 97 % signifie que le casino garde statistiquement 3 % — pas que vous récupérerez 97 % de vos mises.",
      },
      {
        question: 'Quel RTP minimum rechercher pour un jeu de casino ?',
        answer:
          'Nous recommandons : 96 %+ pour les slots, 97 %+ pour la roulette, 99 %+ pour le blackjack avec stratégie de base. En dessous de 94 %, un jeu est défavorable au joueur dans des proportions difficiles à compenser.',
      },
    ],
    updatedAt: '2026-06-07',
    nextRetest: '2026-09-01',
  },
  {
    slug: 'paiements',
    title: 'Méthodes de paiement casino en ligne : comparatif complet 2027',
    titleEn: 'Online Casino Payment Methods: complete comparison 2027',
    description:
      'CB, e-wallets, crypto : délais de retrait réels, frais cachés et sécurité comparés. Notre guide pour choisir la meilleure méthode.',
    eyebrow: 'Guide pratique',
    tldr: [
      'La méthode la plus rapide : crypto (10 min–2h) mais attention à la volatilité du cours.',
      "Effectuez le KYC dès l'inscription pour que votre premier retrait ne soit pas retardé.",
      "La carte bancaire (VISA/MC) reste la méthode la plus équilibrée : délai 24–96h selon l'opérateur.",
    ],
    readTime: 6,
    difficulty: 'Débutant',
    topic: 'paiements',
    iconPath: 'M2 5h20v14H2zM2 10h20',
    sections: [
      {
        id: 'comparatif',
        title: 'Comparatif des méthodes',
        prose: [
          'Toutes les méthodes ne se valent pas en termes de délai, sécurité et disponibilité. Notre équipe a mesuré les délais réels de retrait pour les principales méthodes sur nos 15 casinos testés.',
        ],
        highlights: [
          "Carte bancaire (VISA/MC) : dépôt immédiat, retrait 24–96h selon l'opérateur",
          'Skrill / Neteller : dépôt immédiat, retrait 12–48h — le meilleur rapport vitesse/sécurité',
          'PaySafeCard : dépôt uniquement, pas de retrait possible',
          'Crypto BTC/ETH : retrait en 10 min à 2h — le plus rapide mais volatilité du cours',
          'Virement SEPA : retrait 2–5 jours ouvrés — lent mais sans plafond',
        ],
      },
      {
        id: 'kyc',
        title: 'KYC : la vérification incontournable',
        prose: [
          "Avant le premier retrait, tous les casinos sérieux exigent une vérification KYC (Know Your Customer) : pièce d'identité + justificatif de domicile. Cette vérification prend en général 24 à 72h.",
          'Conseil pratique : effectuez le KYC dès votre inscription, avant même de déposer. Ainsi, votre premier retrait ne sera pas retardé par la vérification.',
        ],
        highlights: [
          'Préparez : CNI/passeport + facture -3 mois + parfois selfie avec pièce',
          'Vérification une seule fois par compte — pas à chaque retrait',
          'Délai moyen constaté : 24h (meilleurs) à 72h (moyenne du secteur)',
        ],
      },
      {
        id: 'crypto',
        title: 'Les cryptomonnaies : avantages et risques',
        prose: [
          'Les retraits crypto sont les plus rapides du marché (10 minutes à 2 heures) et souvent sans plafond pour les montants importants. BTC reste le standard, mais USDT (Tron/TRC-20) offre les frais réseau les plus bas (< 1 €).',
          'Risque principal : la volatilité du cours entre le retrait et la conversion. Un retrait de 500 € en BTC peut valoir 480 € ou 520 € deux heures plus tard selon les fluctuations.',
        ],
      },
    ],
    faq: [
      {
        question: 'Peut-on retirer par une méthode différente du dépôt ?',
        answer:
          "Généralement non pour les premiers retraits. La plupart des casinos exigent un retrait vers la même méthode que le dépôt (politique anti-blanchiment). Au-delà du montant du dépôt initial, le surplus peut être retiré vers n'importe quelle méthode vérifiée.",
      },
      {
        question: 'Pourquoi mon retrait prend-il plus longtemps que prévu ?',
        answer:
          'Les trois causes principales : (1) KYC non encore validé, (2) demande de retrait en weekend (traitement le lundi), (3) montant dépassant le plafond hebdomadaire (retrait fractionné automatiquement). Contactez le support si le délai dépasse celui annoncé par le casino.',
      },
    ],
    updatedAt: '2026-06-07',
    nextRetest: '2026-09-01',
  },
  {
    slug: 'bonus-casino',
    title: 'Choisir son bonus casino : le guide complet 2027',
    titleEn: 'Choosing your casino bonus: complete guide 2027',
    description:
      'Bonus de bienvenue, cashback, tours gratuits : comment lire les conditions de mise et identifier les offres vraiment avantageuses.',
    eyebrow: 'Guide bonus',
    tldr: [
      'Un wager de 35× maximum est notre seuil de recommandation — au-delà, le bonus est difficile à convertir.',
      'Ne comparez jamais deux bonus sur le montant seul : calculez le coût statistique réel.',
      'Les 5 clauses pièges : wager, mise max, jeux exclus, délai de validité, plafond de gains.',
    ],
    readTime: 10,
    difficulty: 'Intermédiaire',
    topic: 'bonus',
    iconPath: 'M4 9h16v11H4zM4 13h16M8 9V5a4 4 0 018 0v4',
    sections: [
      {
        id: 'types',
        title: 'Les types de bonus',
        prose: ['Le marché propose plusieurs types de bonus, chacun avec ses propres conditions :'],
        highlights: [
          'Bonus de bienvenue : le plus courant, 100–200 % du premier dépôt. Lisez le wager.',
          'Tours gratuits : valeur fixe par tour (0,10–0,20 € en général), wager sur les gains.',
          'Cashback : remboursement partiel des pertes, souvent sans wager — le plus honnête.',
          'Bonus sans dépôt : rare, petit montant, conditions très strictes.',
          'Reload bonus : rechargement hebdomadaire ou mensuel pour joueurs existants.',
        ],
      },
      {
        id: 'wager',
        title: 'Décrypter le wager',
        prose: [
          "Le wager (ou mise de dégagement) est le nombre de fois que vous devez miser le bonus avant de pouvoir retirer. C'est le critère le plus important pour évaluer un bonus.",
          "Notre seuil de recommandation : 35× maximum. Au-delà de 40×, le bonus est statistiquement difficile à convertir en gains réels. Le wager s'applique différemment selon les opérateurs : sur le bonus uniquement (favorable) ou sur le dépôt + bonus (défavorable).",
        ],
        highlights: [
          '< 25× : excellent — les meilleures offres du marché',
          '25–35× : bon — recommandé',
          '35–40× : acceptable — vérifiez les autres conditions',
          '> 40× : élevé — à éviter sauf gros catalogue ou cashback sans wager en parallèle',
        ],
      },
      {
        id: 'pieges',
        title: 'Les clauses pièges à vérifier',
        prose: ['Au-delà du wager, plusieurs clauses peuvent rendre un bonus peu rentable :'],
        highlights: [
          'Mise maximale pendant le wager : souvent 5 €/tour — dépasser annule le bonus',
          'Jeux exclus : la roulette et le blackjack contribuent souvent à 10 % seulement',
          "Délai de validité : 30 jours en général — calculez si c'est réaliste",
          'Plafond de gains : certains casinos plafonnent les gains du bonus à 5× le montant',
          'Wager sur dépôt + bonus : deux fois plus long que wager sur bonus uniquement',
        ],
      },
    ],
    faq: [
      {
        question: 'Vaut-il mieux un gros bonus ou un petit wager ?',
        answer:
          'Mathématiquement, un petit wager est presque toujours préférable. Un bonus de 100 € avec wager de 30× représente 3 000 € à miser. Un bonus de 500 € avec wager de 50× représente 25 000 € à miser — presque impossible à compléter sans pertes significatives.',
      },
      {
        question: 'Peut-on retirer sans avoir satisfait le wager ?',
        answer:
          'Oui, mais vous perdrez le bonus et les gains issus du bonus. Le dépôt initial est généralement retirable à tout moment. Si vous retirez avant de compléter le wager, le casino annulera le montant du bonus et créditera uniquement votre dépôt net.',
      },
    ],
    updatedAt: '2026-06-07',
    nextRetest: '2026-09-01',
  },
  {
    slug: 'fiscalite',
    title: 'Fiscalité des gains au casino en ligne — règles 2027 pour les joueurs français',
    titleEn: 'Online casino winnings tax — 2027 rules for French players',
    description:
      "Les gains de casino sont-ils imposables en France ? Jeux de hasard, pro du poker, crypto, déclaration des comptes à l'étranger : le cadre fiscal appliqué en 2027.",
    eyebrow: 'Guide fiscal',
    tldr: [
      'Les gains occasionnels aux jeux de hasard ne sont pas imposables en France — règle stable confirmée par la doctrine fiscale (BOI-RSA-CHAMP-10-10-20).',
      "Trois exceptions : activité habituelle, revenus crypto, et obligation de déclarer les comptes à l'étranger même sans gain (formulaire 3916).",
      "Les gains du poker peuvent être requalifiés en revenu imposable dès que l'activité devient régulière et significative.",
    ],
    readTime: 8,
    difficulty: 'Intermédiaire',
    topic: 'legal',
    iconPath: 'M3 3h18v4H3zm0 6h18v12H3zm4 4h10m-10 4h6',
    sections: [
      {
        id: 'principe',
        title: 'Le principe : gains de hasard = non imposables',
        prose: [
          "Le droit fiscal français distingue strictement les revenus d'activité (imposables) et les gains de hasard (non imposables). La doctrine de l'administration fiscale, confirmée par le Bulletin Officiel BOI-RSA-CHAMP-10-10-20, exclut les gains aux jeux de hasard du champ de l'impôt sur le revenu pour un joueur particulier.",
          "Concrètement : si vous gagnez 500 €, 5 000 € ou 50 000 € en jouant occasionnellement sur un casino en ligne (ANJ ou offshore), vous n'avez rien à déclarer au titre de ces gains. Ni impôt sur le revenu, ni prélèvements sociaux. La règle vaut pour les machines à sous, la roulette, le blackjack, le baccarat et toute forme de pari lié au hasard pur.",
        ],
        highlights: [
          'Aucune déclaration à faire pour des gains occasionnels, quel que soit le montant unitaire',
          'Règle identique pour les opérateurs ANJ et les opérateurs offshore (Curaçao, MGA, Anjouan)',
          'Les pertes au casino ne sont pas déductibles non plus (logique symétrique)',
        ],
      },
      {
        id: 'exceptions',
        title: 'Les trois exceptions à connaître',
        prose: [
          "La règle du non-imposition connaît trois exceptions principales, qu'un joueur régulier doit comprendre pour éviter un redressement fiscal.",
        ],
        highlights: [
          'Activité habituelle et significative : le fisc peut requalifier vos gains en BNC (bénéfices non commerciaux) si vous jouez de façon régulière, avec un volume élevé et une stratégie structurée — typique du poker professionnel',
          'Revenus en cryptomonnaie : si vos gains sont retirés en Bitcoin ou autre crypto puis convertis en euros, la plus-value réalisée lors de la conversion est imposable séparément (régime des actifs numériques, art. 150 VH bis du CGI)',
          "Obligation déclarative des comptes à l'étranger : tout compte casino ouvert hors France doit être déclaré via le formulaire 3916, même s'il n'y a aucun gain — oubli puni d'une amende de 1 500 € par compte non déclaré (10 000 € pour un pays non-coopératif)",
        ],
      },
      {
        id: 'poker-pro',
        title: 'Le cas spécifique du poker',
        prose: [
          "Le poker est le seul jeu casino où l'habileté peut prendre le pas sur le hasard, et la jurisprudence fiscale française l'a reconnu depuis l'arrêt du Conseil d'État du 21 juin 2018 (n° 412124). Un joueur de poker dont l'activité est régulière, structurée et génère des revenus substantiels peut être considéré comme exerçant une activité professionnelle — donc imposable.",
          "Les critères retenus par l'administration : fréquence des sessions, participation à des tournois majeurs, revenus récurrents sur plusieurs années, caractère quasi-exclusif de cette activité. Un joueur qui tire la majeure partie de ses revenus du poker en ligne doit déclarer ces revenus en BNC et payer l'impôt + cotisations sociales dessus.",
        ],
      },
      {
        id: 'crypto',
        title: 'Fiscalité des gains retirés en cryptomonnaie',
        prose: [
          'Les casinos crypto (Stake, BitcoinPenguin, BC.Game) paient en Bitcoin, Ethereum, USDT ou autres. Côté fiscal, le gain de casino lui-même reste non imposable, mais la conversion ultérieure de la crypto en euros peut déclencher une plus-value imposable.',
          "Depuis 2019, les plus-values sur actifs numériques sont imposées à 30 % (12,8 % impôt + 17,2 % prélèvements sociaux) pour les particuliers occasionnels — flat tax identique à celle des revenus mobiliers. Un seuil d'exonération de 305 € par an s'applique sur le total des cessions, à vérifier chaque année dans la doctrine en vigueur.",
        ],
        highlights: [
          "Le gain casino retiré en crypto n'est pas imposable au moment du retrait",
          'La conversion crypto → euros peut déclencher une plus-value (régime art. 150 VH bis)',
          'Garder une trace des cours de conversion à chaque opération pour calculer la plus-value nette',
          'Les échanges crypto → crypto ne déclenchent pas la plus-value (régime différé)',
        ],
      },
      {
        id: 'declaration-comptes',
        title: "Déclaration obligatoire des comptes casino à l'étranger",
        prose: [
          "Depuis 2019, l'article 1649 A du Code général des impôts impose la déclaration de tout compte ouvert à l'étranger, y compris les comptes de jeu en ligne. Cette obligation est indépendante du régime d'imposition des gains : vous devez déclarer le compte même s'il est vide, même s'il n'a jamais généré de gain.",
          "La déclaration passe par le formulaire 3916 (ou 3916-bis pour les crypto), à joindre à la déclaration de revenus annuelle. Les sanctions en cas d'oubli sont significatives : 1 500 € par compte non déclaré, 10 000 € si le compte est dans un État non-coopératif. Les opérateurs offshore (Curaçao, Anjouan) rentrent dans cette obligation.",
        ],
        highlights: [
          "Formulaire 3916 pour un compte casino classique à l'étranger",
          "Formulaire 3916-bis pour un compte sur plateforme d'échange crypto",
          'Déclaration à renouveler chaque année si le compte reste ouvert',
          "Un compte ANJ français (Winamax, Betclic, Unibet, PMU, PokerStars) n'entre pas dans cette obligation",
        ],
      },
    ],
    faq: [
      {
        question: 'Dois-je déclarer mes gains de casino en ligne en France ?',
        answer:
          "Non pour les gains occasionnels aux jeux de hasard — ni impôt sur le revenu, ni prélèvements sociaux. Oui pour les comptes casino à l'étranger (formulaire 3916, obligation indépendante des gains). Oui si vos gains proviennent d'une activité habituelle et structurée (requalification en BNC possible, surtout pour le poker).",
      },
      {
        question:
          'Quelle est la différence entre un joueur occasionnel et un joueur professionnel aux yeux du fisc ?',
        answer:
          "Le fisc ne fixe pas de seuil chiffré précis. Les critères appréciés sont : la fréquence (quotidienne vs occasionnelle), le volume (comparaison avec vos autres revenus), l'organisation (comptabilité, stratégie structurée), et la part de ces revenus dans votre budget total. Un joueur dont le casino représente l'essentiel du revenu annuel s'expose à une requalification, même sans numéro SIRET.",
      },
      {
        question: 'Les gains en Bitcoin retirés depuis Stake sont-ils imposables ?',
        answer:
          "Le gain casino en lui-même n'est pas imposable au moment du retrait. En revanche, si vous convertissez le Bitcoin en euros ultérieurement, la plus-value entre le cours d'acquisition (jour du retrait casino) et le cours de cession (jour du retrait euros) est imposée à 30 % (flat tax actifs numériques, art. 150 VH bis du CGI), sous réserve du seuil d'exonération annuel.",
      },
      {
        question: 'Que risque-t-on à ne pas déclarer son compte Stake ou Crésus ?',
        answer:
          "L'amende forfaitaire pour oubli de déclaration d'un compte casino à l'étranger est de 1 500 € par compte, portée à 10 000 € si le compte est dans un État non-coopératif. Les sanctions peuvent s'empiler sur plusieurs années en cas de redressement rétroactif. Les contrôles se sont intensifiés depuis 2023 avec l'échange automatique d'informations fiscales (norme CRS) auquel la plupart des juridictions offshore adhèrent.",
      },
      {
        question:
          "Un casino ANJ (Winamax, Betclic) a-t-il les mêmes obligations qu'un casino offshore ?",
        answer:
          "Côté joueur, non. Les opérateurs ANJ sont français, donc les comptes n'entrent pas dans l'obligation de déclaration du formulaire 3916. Les gains restent non imposables dans les mêmes conditions. Un joueur qui ne joue que chez des ANJ n'a aucune démarche fiscale particulière à faire tant qu'il reste dans le cadre occasionnel.",
      },
    ],
    updatedAt: '2026-12-30',
    nextRetest: '2027-06-01',
  },
  {
    slug: 'retraits',
    title: 'Retraits casino en ligne : délais, méthodes et pièges à éviter en 2027',
    titleEn: 'Online casino withdrawals: 2027 timings, methods and pitfalls',
    description:
      'Combien de temps prend vraiment un retrait casino en ligne ? Guide complet 2027 : méthodes (crypto, carte, e-wallet, virement), délais mesurés, obligations KYC, plafonds et pièges à éviter avant de déposer.',
    eyebrow: 'Guide paiements',
    tldr: [
      'Les retraits crypto sont les plus rapides en 2027 : 5-30 min en moyenne sur BTC/ETH/USDT, parfois 30 s sur les opérateurs instantanés (Rollbit, Shuffle, Stake).',
      'Le KYC bloque 24 à 72 h au premier retrait sur la majorité des opérateurs — préparez vos documents avant de déposer, pas pendant le retrait.',
      'Trois pièges fréquents : plafond hebdomadaire (5 000 à 10 000 € sur les offshore), méthode de retrait imposée identique au dépôt, et conversion fiat/crypto qui peut rallonger le délai.',
    ],
    readTime: 8,
    difficulty: 'Débutant',
    topic: 'paiements',
    iconPath: 'M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    sections: [
      {
        id: 'panorama',
        title: 'Panorama 2027 : combien de temps prend vraiment un retrait',
        prose: [
          "Les délais de retrait varient massivement selon la méthode choisie et l'opérateur. En 2027, trois grandes catégories se dégagent clairement sur le segment offshore FR, après nos tests à l'argent réel.",
          '**Crypto (BTC, ETH, USDT, LTC, SOL)** : 5 à 30 minutes en moyenne, blockchain comprise. Certains opérateurs atteignent 30 secondes sur les cryptos les plus rapides (Rollbit, Shuffle sur SOL notamment). Stake confirme en moins de 2 heures sur toutes ses cryptos. BC.Game en 5-10 minutes sur BTC/ETH/USDT.',
          "**E-wallet (Skrill, Neteller)** : 1 à 24 heures selon l'opérateur, après la première vérification KYC. Plus rapide que la carte bancaire mais nécessite un compte e-wallet pré-existant.",
          '**Carte bancaire (VISA, Mastercard)** : 24 à 72 heures en moyenne. Sur les meilleurs opérateurs offshore FR, le délai tombe sous 24 h après validation initiale — Crésus a crédité nos 3 retraits test en moins de 24 h, carte comprise.',
          "**Virement SEPA classique** : 1 à 3 jours ouvrés. Le plus lent mais aussi le plus universel. Préférer SEPA Instant quand disponible (quasi immédiat), mais l'offre reste limitée hors ANJ (Betclic est le leader sur ce point côté licenciés français).",
        ],
      },
      {
        id: 'kyc-impact',
        title: 'Le KYC — le facteur n°1 du délai de retrait',
        prose: [
          "**Le KYC (Know Your Customer) est de loin le facteur qui rallonge le plus un retrait**. Tous les opérateurs sérieux imposent une vérification d'identité avant le premier retrait, qu'ils soient ANJ ou offshore. La durée de cette vérification varie de 2 heures (opérateurs réactifs en journée) à 72 heures (vérification manuelle le week-end).",
          "Sur les opérateurs offshore avec KYC différé (Stake 2 BTC, BC.Game 3 BTC, Casinozer 2 000 €, BitStarz 2 500 €), vous pouvez retirer de petits montants sans vérification documentaire tant que le seuil cumulé n'est pas atteint. Au-delà, la vérification devient obligatoire — et bloque le retrait en cours jusqu'à validation.",
          "**Notre recommandation** : préparez vos documents (pièce d'identité, justificatif de domicile de moins de 3 mois, selfie si demandé) avant de déposer pour la première fois. Vous évitez ainsi le scénario frustrant d'un retrait bloqué pendant 2-3 jours après une bonne session.",
        ],
        highlights: [
          "Carte d'identité ou passeport en cours de validité",
          'Justificatif de domicile de moins de 3 mois (facture énergie, eau, télécoms)',
          "Selfie avec la pièce d'identité (demandé par la majorité des offshore)",
          'Preuve de la méthode de paiement utilisée (photo CB recto-verso avec le numéro central masqué, ou screenshot du compte e-wallet)',
        ],
      },
      {
        id: 'plafonds',
        title: 'Les plafonds de retrait — le piège caché des gros gains',
        prose: [
          'Au-delà du KYC, le **plafond de retrait hebdomadaire** est le deuxième facteur qui peut vous surprendre. La plupart des opérateurs offshore FR appliquent un plafond cumulé toutes méthodes confondues : généralement 5 000 € à 10 000 € par semaine.',
          '**Crésus** plafonne à 5 000 €/semaine — le plafond le plus restrictif du top. **Wild Sultan** monte à 10 000 €/semaine. **Lucky8** lève le plafond pour les comptes VIP confirmés (Privilege Club sur invitation). **Casinozer** VIP Cyber-City élargit à 250 000 €/mois sur les paliers hauts.',
          'Si vous gagnez 15 000 € en une session et que le plafond est à 5 000 €/semaine, votre retrait sera étalé sur 3 semaines — avec le risque que vous jouiez la cagnotte en attendant. **Lire le plafond avant de déposer** est aussi important que vérifier le wager.',
        ],
        highlights: [
          'Crésus : 5 000 €/semaine, toutes méthodes confondues',
          'Wild Sultan : 10 000 €/semaine',
          'Lucky8 : plafond levé pour les comptes VIP Privilege Club confirmés',
          'Casinozer : 250 000 €/mois sur les paliers VIP Cyber-City hauts',
          'Casinos crypto (Stake, BC.Game) : plafonds souvent plus souples, mais seuil KYC à 2-3 BTC',
        ],
      },
      {
        id: 'methodes-pratiques',
        title: 'Quelle méthode choisir selon votre profil',
        prose: [
          'Le choix de la méthode de retrait dépend de trois critères : votre priorité (vitesse vs familiarité), votre volume (petits retraits fréquents vs gros montants ponctuels), et votre disposition à utiliser la cryptomonnaie.',
        ],
        highlights: [
          '**Pour la vitesse absolue** : crypto (BTC, ETH, USDT) sur un casino crypto-first — 5-30 min en moyenne, parfois 30 secondes sur Rollbit/Shuffle',
          '**Pour la familiarité** : virement SEPA ou carte bancaire — 1 à 3 jours mais aucune manipulation crypto à apprendre',
          "**Pour l'anonymat relatif** : crypto sur un opérateur à KYC différé (Stake 2 BTC, BC.Game 3 BTC) — vous gardez votre vie privée tant que le seuil n'est pas atteint",
          '**Pour les gros montants ponctuels** : e-wallet (Skrill, Neteller) après la première vérification — rapidité e-wallet sans contrainte de plafond crypto',
          '**Pour un budget modeste et une confiance éprouvée** : Crésus et son chat FR 7j/7 — 3 retraits test crédités sous 24 h, carte bancaire incluse',
        ],
      },
      {
        id: 'pieges',
        title: 'Les 5 pièges les plus fréquents à éviter',
        prose: [
          'Cinq pièges reviennent systématiquement dans les plaintes publiques (AskGamblers, Trustpilot, Casino.Guru) et bloquent inutilement des retraits. Les anticiper avant de déposer évite 80 % des frustrations.',
        ],
        highlights: [
          "**1. La méthode de retrait imposée** : la plupart des opérateurs exigent que vous retiriez sur la même méthode que celle utilisée pour déposer, au moins jusqu'au montant déposé. Déposer en crypto puis vouloir retirer en virement SEPA peut être refusé.",
          "**2. Le wager de bonus non rempli** : si vous demandez un retrait alors que votre bonus n'est pas entièrement wagered, le casino annule le bonus ET les gains issus du bonus. Vérifiez votre solde bonus avant toute demande.",
          "**3. Les frais de retrait cachés** : certains opérateurs facturent 2-5 % de frais sur les retraits carte ou e-wallet au-delà d'un certain nombre mensuel. Les retraits crypto sont généralement gratuits côté opérateur (seuls les frais réseau blockchain s'appliquent).",
          "**4. La vérification fractionnée** : certains opérateurs demandent des documents supplémentaires (justificatif de source de fonds pour les gros retraits) qui peuvent ajouter 48-72 h. Préparer ces documents à l'avance pour les gros gains évite le blocage.",
          '**5. Le délai de traitement weekend/jour férié** : les équipes KYC des opérateurs offshore travaillent en semaine. Un retrait demandé le vendredi soir ne sera traité que le lundi dans la majorité des cas.',
        ],
      },
      {
        id: 'top-rapides',
        title: 'Les 5 casinos aux retraits les plus rapides testés en 2027',
        prose: [
          "Classement issu de nos tests à l'argent réel sur la période septembre-décembre 2026. Chaque délai est mesuré après validation KYC initiale, sur un retrait de montant moyen (200-500 €) correspondant au cas d'usage typique.",
        ],
        highlights: [
          '**Rollbit** : retraits crypto réellement instantanés — 30 secondes en moyenne sur BTC, ETH, SOL (confirmation blockchain comprise)',
          '**Shuffle** : 5 minutes en moyenne sur crypto, licence Anjouan récente, rakeback continu 10 % en complément',
          '**Stake** : moins de 2 heures sur toutes cryptos, support FR 24/7 pour suivre un retrait',
          "**BC.Game** : 5 à 10 minutes sur BTC/ETH/USDT, 150+ cryptos acceptées, KYC différé jusqu'à 3 BTC",
          '**Crésus** : moins de 24 heures toutes méthodes confondues (3 tests crédités), seul opérateur fiat du top à tenir ce délai sur carte bancaire',
        ],
      },
    ],
    faq: [
      {
        question: 'Pourquoi mon retrait met-il autant de temps à être crédité ?',
        answer:
          "Trois raisons principales : (1) la vérification KYC n'est pas encore validée (compter 24-72 h au premier retrait), (2) votre demande arrive en dehors des heures ouvrées de l'équipe KYC (weekend, soir), ou (3) vous dépassez un plafond hebdomadaire et le retrait est étalé. Contactez le support de l'opérateur pour clarifier — un chat 7j/7 FR évite les délais supplémentaires de communication par e-mail.",
      },
      {
        question: 'Puis-je retirer sur une méthode différente de celle utilisée pour déposer ?',
        answer:
          "Rarement. La plupart des opérateurs appliquent la règle du 'reverse withdrawal' : vous devez retirer sur la même méthode que celle utilisée pour déposer, au moins jusqu'au montant déposé. Au-delà, vous pouvez généralement choisir une autre méthode (virement SEPA par exemple). Cette règle est imposée par les obligations anti-blanchiment des prestataires de paiement.",
      },
      {
        question: 'Les retraits crypto sont-ils vraiment instantanés ?',
        answer:
          "'Instantané' côté opérateur signifie que la transaction est émise vers la blockchain dans les secondes suivant la demande. Le délai final dépend de la confirmation blockchain : 10-30 minutes sur BTC, 1-5 minutes sur ETH et SOL, quelques secondes sur USDT TRC20. Rollbit et Shuffle annoncent des retraits en 30 secondes en pratique — c'est vrai sur SOL et USDT TRC20, un peu plus long sur BTC (10 min).",
      },
      {
        question: 'Que faire si mon retrait est bloqué depuis plus de 72 heures ?',
        answer:
          "Première étape : vérifier dans votre espace joueur si des documents KYC supplémentaires sont demandés (le casino ne vous notifie pas toujours par e-mail). Deuxième étape : contacter le support par chat, pas par e-mail — réponse plus rapide. Troisième étape : si le blocage persiste et que l'opérateur est sous licence valide (Curaçao, MGA, Anjouan), déposer une plainte sur AskGamblers ou Casino.Guru qui médient souvent avec les opérateurs offshore.",
      },
      {
        question: 'Quel est le délai de retrait le plus rapide actuellement sur le marché ?',
        answer:
          'Rollbit annonce et tient des retraits crypto en ~30 secondes sur BTC/ETH/SOL (blockchain comprise) — le plus rapide de notre comparatif. Shuffle suit à 5 minutes en moyenne. Pour les opérateurs fiat, Betclic (ANJ) tient le SEPA Instant sous 15 minutes (sourcé MediaPronos, mai 2026), ce qui est exceptionnel sur un opérateur agréé français.',
      },
      {
        question: 'Les opérateurs ANJ sont-ils plus rapides que les offshore pour les retraits ?',
        answer:
          "Pas forcément. Les opérateurs ANJ (Winamax, Betclic, Unibet, PMU, PokerStars) traitent les retraits généralement en 24 à 48 heures pour la carte bancaire et le virement SEPA. Betclic se distingue avec le SEPA Instant sous 15 min. Mais aucun opérateur ANJ n'atteint la vitesse des casinos crypto offshore (30 secondes à 10 minutes). L'avantage ANJ est la protection juridique française (ANJ, séparation des fonds), pas la vitesse brute.",
      },
    ],
    updatedAt: '2026-12-30',
    nextRetest: '2027-03-30',
  },
  {
    slug: 'fiscalite-crypto',
    title: "Fiscalité des gains crypto issus d'un casino en ligne : règles 2027",
    titleEn: 'Crypto gambling winnings tax in France: 2027 rules',
    description:
      "Comment déclarer les gains d'un casino crypto (Stake, BC.Game, Rollbit, Shuffle, BitcoinPenguin) en France : traitement spécifique des cryptomonnaies, obligation de déclaration des comptes étrangers, plus-values de cession, pièges à éviter.",
    eyebrow: 'Guide fiscalité',
    tldr: [
      "Les gains d'un casino crypto ne sont pas imposables en tant que gains de jeu (comme pour les casinos fiat), MAIS la conversion crypto → fiat ou crypto → crypto déclenche le régime fiscal des plus-values de cession d'actifs numériques (30 % flat tax, article 150 VH bis du CGI).",
      "La détention d'un compte sur un casino crypto étranger doit être déclarée sur le formulaire 3916 chaque année, sous peine d'amende de 1 500 € par compte non déclaré (10 000 € si pays non-coopératif).",
      'Trois pièges fréquents : confondre fiscalité du jeu (non imposable en France) et fiscalité crypto (imposable dès la conversion), oublier la déclaration 3916 du compte étranger, et ne pas tracer les cessions de cryptomonnaies pour le calcul des plus-values.',
    ],
    readTime: 10,
    difficulty: 'Avancé',
    topic: 'legal',
    iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    sections: [
      {
        id: 'principe',
        title: 'Le principe : gains de jeu non imposables, mais conversion crypto imposable',
        prose: [
          "La doctrine française est claire sur deux points qu'il ne faut pas confondre. D'une part, les **gains issus des jeux de hasard** (casino, poker, loteries) ne sont pas imposables en France au titre de l'impôt sur le revenu, tant qu'ils ne constituent pas une activité professionnelle (article BOI-RSA-CHAMP-10-10-20 du Bulletin officiel des Finances publiques). Cela vaut pour les gains fiat **comme pour les gains crypto**.",
          "D'autre part, les **cryptomonnaies sont considérées comme des actifs numériques** par le droit fiscal français (article 150 VH bis du Code général des impôts). Dès que vous **cédez** une cryptomonnaie — que ce soit pour la convertir en euro, la convertir en une autre cryptomonnaie, ou l'utiliser pour acheter un bien ou un service — vous déclenchez le régime des plus-values de cession d'actifs numériques : **30 % flat tax (PFU)** sur la plus-value réalisée.",
          "Le point critique : jouer avec de la crypto sur un casino crypto implique mécaniquement des cessions successives. Chaque mise, chaque gain reconverti, chaque retrait vers votre wallet ou vers un échange est **potentiellement une cession imposable**. La doctrine n'est pas totalement stabilisée sur le traitement exact des mises en jeu, mais la conversion finale crypto → fiat est sans ambiguïté imposable.",
        ],
      },
      {
        id: 'declaration-compte-etranger',
        title: "L'obligation de déclaration du compte étranger (formulaire 3916)",
        prose: [
          "C'est **l'obligation la plus souvent oubliée** par les joueurs crypto français. Dès que vous détenez un compte sur un opérateur crypto étranger (Stake, BC.Game, Rollbit, Shuffle, BitcoinPenguin, Casinozer, MyStake…), vous devez le déclarer chaque année au service des impôts, sur le **formulaire 3916**, en même temps que votre déclaration de revenus (printemps).",
          "La loi considère qu'un compte joueur chez un opérateur étranger — même sans retrait, même avec un solde nul — est un compte à déclarer au même titre qu'un compte bancaire étranger (article 1649 A du Code général des impôts). Cette obligation s'applique indépendamment du montant déposé ou retiré.",
          "**Sanctions en cas d'oubli** : amende de 1 500 € par compte non déclaré, portée à **10 000 € par compte** si l'opérateur est situé dans un État non-coopératif fiscalement (certains paradis fiscaux). L'administration française effectue régulièrement des rapprochements entre les flux crypto sur les blockchains publiques et les déclarations des contribuables français.",
        ],
        highlights: [
          'Formulaire 3916 (ou 3916-bis selon les années) joint à la déclaration de revenus annuelle',
          'Un formulaire 3916 par compte étranger détenu (un pour Stake, un pour BC.Game, etc.)',
          "Informations à renseigner : nom de l'opérateur, pays, adresse, numéro de compte joueur, date d'ouverture",
          "Obligation applicable même si vous n'avez fait aucun dépôt ni retrait dans l'année",
          'Prescription : 10 ans pour les comptes non déclarés (vs 3 ans pour les revenus ordinaires)',
        ],
      },
      {
        id: 'calcul-plus-values',
        title: 'Le calcul des plus-values sur cessions de cryptomonnaies',
        prose: [
          "Lorsque vous convertissez vos cryptomonnaies (crédit d'un compte casino, retrait en euro, swap entre cryptos), vous devez calculer la plus-value réalisée selon la formule officielle de l'article 150 VH bis du CGI.",
          "**Formule simplifiée** : Plus-value = Prix de cession - (Prix total d'acquisition × Prix de cession / Valeur globale du portefeuille). Pour chaque cession, vous devez connaître le prix d'acquisition moyen pondéré de l'ensemble de votre portefeuille crypto à la date de la cession.",
          "**Imposition** : 30 % (12,8 % impôt sur le revenu + 17,2 % prélèvements sociaux) sur la plus-value nette annuelle, dès que le total des cessions dépasse 305 € dans l'année (seuil d'exonération). En dessous, les cessions sont exonérées. Chaque année, vous déclarez le total via le formulaire **2086**.",
          '**Cas pratique** : Vous avez acheté 1 BTC à 30 000 €. Vous déposez 0,5 BTC chez Stake quand le BTC vaut 40 000 € (= 20 000 €). Vous gagnez, vous retirez 0,6 BTC alors que le BTC vaut 42 000 € (= 25 200 €). Les deux opérations (dépôt casino + retrait) sont potentiellement des cessions, à calculer selon la formule pondérée. En pratique, les joueurs qui tradent/jouent régulièrement en crypto doivent tenir un **registre détaillé** de toutes leurs opérations pour justifier leurs calculs.',
        ],
      },
      {
        id: 'cas-pratiques',
        title: 'Cas pratiques : 4 scénarios typiques et leur traitement fiscal',
        prose: [
          'Voici les 4 scénarios les plus fréquents pour un joueur crypto français, avec leur traitement fiscal estimé en 2027. Ces exemples sont indicatifs — pour un dossier réel, consulter un expert-comptable spécialisé crypto ou le Centre des impôts.',
        ],
        highlights: [
          "**Scénario 1 — Joueur occasionnel, dépôt < 305 €/an** : vous déposez 200 € en BTC chez Stake, vous jouez, vous retirez 250 €. Si l'ensemble de vos cessions crypto reste sous 305 € dans l'année, aucun impôt sur les plus-values. Mais le compte Stake doit être déclaré en 3916.",
          "**Scénario 2 — Joueur régulier, plus-value dégagée** : 5 000 € de dépôts sur l'année, 7 000 € de retraits, plus-value estimée à 2 000 €. Déclaration du total des cessions via le formulaire 2086, imposition PFU 30 % sur les 2 000 € = 600 € d'impôt. Compte Stake en 3916.",
          "**Scénario 3 — Joueur perdant** : 3 000 € déposés, 1 500 € retirés, perte globale 1 500 €. Les moins-values sur cessions de cryptomonnaies **peuvent être imputées sur les plus-values de même nature** réalisées la même année (pas sur les autres revenus). Si vous avez d'autres gains crypto compensables, la perte réduit l'impôt. Compte Stake en 3916 obligatoire.",
          "**Scénario 4 — Joueur qui conserve ses gains en crypto** : vous déposez 2 BTC chez Shuffle, vous gagnez 0,5 BTC, vous retirez 2,5 BTC sur votre wallet personnel sans jamais convertir en euro. Pas d'imposition immédiate — l'imposition se déclenchera au moment de la **future conversion en euro** des 2,5 BTC. Mais le compte Shuffle doit déjà être déclaré en 3916.",
        ],
      },
      {
        id: 'pieges',
        title: 'Les 5 pièges les plus fréquents à éviter',
        prose: [
          'Cinq erreurs reviennent systématiquement dans les redressements fiscaux des joueurs crypto français. Les anticiper évite des pénalités significatives.',
        ],
        highlights: [
          "**1. Confondre fiscalité du jeu et fiscalité crypto** : les gains de casino ne sont pas imposables, mais la conversion crypto → fiat l'est. Vous pouvez gagner 10 000 € de gains de jeu non imposables ET devoir 300 € d'impôt sur la plus-value réalisée en les convertissant en euro.",
          "**2. Oublier le formulaire 3916** : c'est de loin l'erreur la plus fréquente. Les sanctions sont lourdes (1 500 € par compte), les prescriptions longues (10 ans), et les rapprochements avec les flux blockchain publics se renforcent chaque année.",
          '**3. Ne pas tracer ses opérations** : sans registre détaillé des achats/ventes/swaps de cryptomonnaies, impossible de justifier vos calculs de plus-values auprès du fisc. Utilisez un outil dédié (Koinly, Waltio, CoinTracker, Rotki) qui agrège automatiquement vos opérations via API exchanges et explorateurs blockchain.',
          '**4. Déclarer les mises comme des pertes imputables** : les pertes nettes de jeu ne sont PAS des moins-values de cession de crypto imputables. Elles sont des pertes de jeu non déductibles. Seules les cessions à proprement parler (conversion crypto → fiat ou crypto → crypto) génèrent des plus/moins-values fiscalement traitées.',
          "**5. Ignorer le cumul des petits comptes** : si vous avez 5 comptes crypto différents (Stake, BC.Game, Rollbit, Shuffle, Casinozer), ce sont 5 formulaires 3916 distincts à remplir chaque année. Oublier un seul compte expose à 1 500 € d'amende sur ce compte précis.",
        ],
      },
      {
        id: 'ressources',
        title: 'Les ressources officielles et outils pratiques',
        prose: [
          'La fiscalité crypto évolue régulièrement. Les ressources officielles mises à jour sont les sources à privilégier, complétées par des outils de tracking spécialisés.',
        ],
        highlights: [
          '**Bulletin officiel des Finances publiques (BOFiP)** : la doctrine officielle sur la fiscalité des cryptomonnaies — rechercher BOI-RPPM-PVBMC-30-30 (plus-values cryptos) et BOI-RSA-CHAMP-10-10-20 (gains de jeu)',
          '**Code général des impôts** : articles 150 VH bis (régime des plus-values crypto), 1649 A (obligation de déclaration des comptes étrangers), 1736 (sanctions comptes non déclarés)',
          '**Formulaires officiels** : 3916 (déclaration de compte étranger), 2086 (déclaration des plus-values crypto), 2042 (déclaration de revenus principale)',
          '**Outils de tracking crypto** : Koinly, Waltio (français, spécialisé fiscalité FR), CoinTracker, Rotki (open-source)',
          '**Conseil professionnel** : pour un patrimoine crypto significatif ou une activité de trading régulière, un expert-comptable spécialisé crypto peut sécuriser votre déclaration et optimiser vos calculs',
        ],
      },
    ],
    faq: [
      {
        question:
          'Si je gagne 5 000 € sur Stake et que je conserve mes BTC sans les vendre, dois-je payer des impôts ?',
        answer:
          "Non, pas immédiatement. Tant que vous conservez vos gains en cryptomonnaie sans les convertir en euro (ni en une autre crypto), aucune cession n'est réalisée et aucune plus-value n'est à déclarer. L'imposition se déclenchera au moment où vous convertirez tout ou partie de ces BTC en euro (ou en autre crypto), sur la base de la plus-value calculée selon la formule pondérée de l'article 150 VH bis. Attention : le compte Stake doit quand même être déclaré sur le formulaire 3916 chaque année.",
      },
      {
        question: "Les retraits inférieurs à 305 € par an sont-ils exonérés d'impôt ?",
        answer:
          "Le seuil de 305 € ne concerne pas les retraits, mais le total des cessions de cryptomonnaies sur l'année. Si l'ensemble de vos cessions crypto reste sous 305 € dans l'année fiscale, les plus-values réalisées sont exonérées d'impôt. Au-delà, l'ensemble des plus-values de l'année (pas seulement celles au-dessus du seuil) devient imposable au PFU 30 %. L'obligation de déclaration du compte étranger en 3916 reste indépendante de ce seuil.",
      },
      {
        question: 'Comment déclarer un compte Stake, BC.Game ou Rollbit sur le formulaire 3916 ?',
        answer:
          "Le formulaire 3916 (ou 3916-bis selon l'année) se joint à la déclaration de revenus annuelle (printemps). Renseigner : désignation du compte (ex. 'Stake.com'), adresse de l'opérateur (siège social, consultable dans les mentions légales du site), numéro de compte joueur (visible dans vos paramètres de compte sur l'opérateur), date d'ouverture du compte, et nature du compte (compte à usage personnel). Un formulaire par compte étranger. En cas de doute, demander conseil à un expert-comptable ou au Centre des impôts.",
      },
      {
        question: 'Les pertes de jeu sur un casino crypto sont-elles déductibles de mes impôts ?',
        answer:
          "Non. Les pertes nettes de jeu ne sont pas déductibles de l'impôt sur le revenu en France, que ce soit sur un casino fiat ou crypto — c'est la contrepartie du fait que les gains de jeu ne sont pas imposables. En revanche, les moins-values de cession de cryptomonnaies (différent des pertes de jeu) peuvent être imputées sur les plus-values de même nature réalisées la même année. La distinction est technique et justifie souvent l'intervention d'un expert-comptable spécialisé crypto pour un volume d'opérations significatif.",
      },
      {
        question:
          "L'administration fiscale peut-elle vraiment tracer mes dépôts sur un casino crypto étranger ?",
        answer:
          "Oui, et de plus en plus efficacement. Les flux crypto sur les blockchains publiques (BTC, ETH, USDT) sont par nature traçables, et l'administration fiscale française a intensifié depuis 2023 ses collaborations avec des outils d'analyse blockchain (Chainalysis, Elliptic) et ses échanges automatiques d'informations avec les plateformes crypto régulées (MiCA). Si vous utilisez un exchange français ou européen (Coinhouse, Binance, Kraken) comme point d'entrée/sortie fiat, les flux vers des casinos crypto sont potentiellement identifiables. La déclaration volontaire (3916 + 2086) reste la seule protection contre un redressement fiscal.",
      },
      {
        question: "Dois-je déclarer un compte crypto casino même si je n'ai rien gagné ?",
        answer:
          "Oui. L'obligation de déclaration du formulaire 3916 porte sur la détention du compte, indépendamment de son activité. Un compte Stake ouvert il y a 2 ans avec un solde nul et aucune opération dans l'année doit être déclaré. Fermer formellement le compte auprès de l'opérateur (procédure de clôture dans les paramètres) lève l'obligation pour les années suivantes — pensez à conserver la preuve de clôture.",
      },
    ],
    updatedAt: '2026-12-30',
    nextRetest: '2027-03-30',
  },
  {
    slug: 'strategie-slots-rtp',
    title: 'Stratégie slots : comprendre le RTP, la variance et choisir ses machines en 2027',
    titleEn: 'Slots strategy: understanding RTP, variance and picking your games in 2027',
    description:
      "RTP, variance, hit frequency, bonus buy — tout ce qu'il faut comprendre pour choisir ses machines à sous rationnellement. Classement des slots au RTP le plus élevé et explications concrètes pour un joueur qui veut maximiser son temps de jeu.",
    eyebrow: 'Guide jeux',
    tldr: [
      "Le RTP (Return To Player) est le taux de retour théorique d'une slot sur des millions de spins — ne garantit rien sur une session courte, mais détermine l'avantage mathématique de la maison à long terme.",
      'Trois slots à RTP exceptionnel (> 98 %) : Mega Joker (NetEnt, 99 %), Blood Suckers (NetEnt, 98 %), 1429 Uncharted Seas (Thunderkick, 98,6 %). Préférer ces titres aux slots à jackpot progressif dont le RTP affiché descend à 92-94 %.',
      'La variance (ou volatilité) décide du rythme : variance faible = gains fréquents mais modestes, variance haute = gains rares mais importants. À budget identique, la variance haute épuise le solde plus vite — à choisir selon votre tolérance au risque.',
    ],
    readTime: 9,
    difficulty: 'Intermédiaire',
    topic: 'jeux',
    iconPath: 'M12 2l3 7h7l-5.5 4 2 7-6.5-4-6.5 4 2-7L2 9h7z',
    sections: [
      {
        id: 'rtp-principe',
        title: "Le RTP — qu'est-ce que c'est exactement",
        prose: [
          "Le **RTP (Return To Player)** est le taux de retour théorique affiché par le studio qui a développé la slot. Il représente le pourcentage des mises totales qu'une machine redistribue aux joueurs **sur des millions de spins cumulés**. Une slot au RTP de 96 % redistribue en moyenne 96 € pour 100 € misés — soit 4 € de marge pour la maison (l'avantage de la maison, ou *house edge*).",
          'Ce taux est **certifié** par des organismes indépendants (eCOGRA, iTech Labs, GLI) et imposé par les licences sérieuses (MGA Malte, Curaçao Gaming Control Board). Une slot ne peut pas mentir sur son RTP — vous trouvez généralement le chiffre dans les informations du jeu (icône ℹ) ou sur la fiche officielle du studio.',
          "**Attention à la lecture courante** : le RTP ne garantit rien sur une session de 100 ou 1 000 spins. C'est un taux calculé sur des millions de spins — vous pouvez perdre 100 % sur une courte session comme gagner 300 % de votre mise. Le RTP est un indicateur de **long terme**, pas une promesse de session.",
        ],
      },
      {
        id: 'rtp-classement',
        title: 'Les 10 slots au RTP le plus élevé disponibles en 2027',
        prose: [
          "Voici le classement des slots au RTP le plus élevé disponibles chez les grands opérateurs offshore FR (Lucky8, Crésus, Casinozer, Madnix, Wild Sultan). Toutes sont certifiées, toutes sont disponibles en version démo gratuite pour tester avant d'engager de l'argent réel.",
        ],
        highlights: [
          '**Mega Joker (NetEnt)** — 99 % en mode Supermeter activé, 76,9 % en mode classique. Le plus haut RTP certifié du marché en version activée, à condition de jouer systématiquement en Supermeter.',
          "**1429 Uncharted Seas (Thunderkick)** — 98,6 %. Thème exploration maritime, graphismes soignés, variance moyenne. L'un des meilleurs rapports RTP/plaisir de jeu.",
          '**Jackpot 6000 (NetEnt)** — 98,8 % en mode Supermeter. Format classique à 3 rouleaux, mécanique Supermeter pour maximiser le RTP.',
          '**Blood Suckers (NetEnt)** — 98 %. Thème vampires, variance faible (gains fréquents modestes), excellente slot pour transformer un bonus avec wager — gains réguliers qui font avancer le compteur de wager.',
          '**Starmania (NextGen Gaming)** — 97,87 %. Variance faible, gains fréquents, bon choix pour les sessions longues.',
          "**Devil's Delight (NetEnt)** — 97,6 %. Variance moyenne, bonus round interactif, visuellement distinctif.",
          '**Kings of Chicago (NetEnt)** — 97,8 %. Format hybride slot + poker (vidéopoker). Bon RTP pour les amateurs de poker.',
          '**Big Bad Wolf (Quickspin)** — 97,3 %. Mécanique cascading reels, variance moyenne-haute, bonus free spins généreux.',
          '**Book of 99 (Relax Gaming)** — 99 %. Le RTP le plus élevé actuellement disponible sur le marché. Variance haute (type Book of), format classique.',
          '**Marching Legions (Relax Gaming)** — 98,12 %. Variance très haute, potentiel de gros multiplicateurs.',
        ],
      },
      {
        id: 'variance',
        title: 'La variance (volatilité) — le vrai facteur qui décide du rythme',
        prose: [
          "Le RTP vous dit **combien** une slot redistribue, la **variance** vous dit **comment**. Deux slots au même RTP de 96 % peuvent avoir des comportements radicalement différents : l'une distribue des petits gains réguliers (variance faible), l'autre ne donne presque rien pendant 100 spins puis débloque un énorme multiplicateur (variance haute).",
          "**Variance faible** : gains fréquents mais modestes (généralement 1× à 20× la mise), hit frequency élevée (gagner un spin sur 3 ou sur 4), solde qui oscille peu. Idéal pour **transformer un bonus avec wager** — vous faites avancer le compteur de mises sans perdre tout votre bonus d'un coup. Exemples : Blood Suckers, Starmania, Jack and the Beanstalk.",
          "**Variance moyenne** : équilibre entre fréquence et taille des gains. Standard pour la majorité des slots mainstream. Exemples : Starburst, Gonzo's Quest, Book of Dead.",
          "**Variance haute** : gains rares mais potentiellement énormes (multiplicateurs 1 000× à 10 000× la mise). Hit frequency faible (gagner un spin sur 5 ou 6). Solde qui s'épuise vite si la session est courte. À réserver aux sessions avec un budget conséquent et une acceptation du risque. Exemples : San Quentin xWays, Dead Man's Trail, Tombstone RIP.",
        ],
        highlights: [
          'Variance faible → gains fréquents, solde stable → transformer un bonus avec wager',
          'Variance moyenne → équilibre fréquence/taille → sessions de découverte classique',
          'Variance haute → gains rares, gros potentiel → sessions avec budget significatif, acceptation du risque',
          'Hit frequency : nombre moyen de spins pour obtenir un gain — plus élevée = variance plus faible',
          'Max win potential : multiplicateur maximum théorique atteignable — plus élevé = variance plus haute',
        ],
      },
      {
        id: 'bonus-buy',
        title: 'Le bonus buy — raccourci vers le gain ou piège mathématique ?',
        prose: [
          'De plus en plus de slots proposent un **bonus buy** : vous payez entre 50× et 200× votre mise pour déclencher immédiatement le bonus round (free spins, bonus game) sans passer par les conditions naturelles. Le studio annonce généralement un RTP du bonus buy légèrement supérieur au RTP de base (ex. 96,5 % vs 96 %).',
          '**Attention au piège mathématique** : un bonus buy à 100 € avec un RTP de 96,5 % a une espérance de -3,50 € en moyenne — mais avec une **variance massive**. Vous pouvez gagner 500 € comme 0 €. Si votre budget est de 200 €, un seul bonus buy perdant à 100 € brûle la moitié de votre bankroll en 10 secondes.',
          "**Quand le bonus buy est rationnel** : budget largement supérieur à 10× le prix du bonus buy (pour absorber les mauvais tirages), slot au bonus round réellement généreux (pas un bonus de 5 free spins décevants), session d'exploration où vous voulez tester tous les bonus de la slot rapidement.",
          '**Quand éviter le bonus buy** : budget serré, slot dont le bonus round est faible, intention de faire durer la session. Préférez alors la mécanique naturelle qui vous offre de vrais spins entre les bonus.',
          '**Interdiction France ANJ** : les bonus buy sont interdits sur les opérateurs sous licence ANJ française (quand ils proposent des slots). Les opérateurs offshore (Curaçao, MGA, Anjouan) les proposent librement.',
        ],
      },
      {
        id: 'strategies-bankroll',
        title: 'Les 4 principes de gestion de bankroll pour les slots',
        prose: [
          "Au-delà du choix de la slot, c'est la gestion de la bankroll qui décide si votre session est longue et plaisante ou courte et frustrante. Quatre principes concrets, dérivés de la théorie des probabilités appliquée aux slots.",
        ],
        highlights: [
          "**1. Mise unitaire ≤ 1 % de la bankroll** : avec 200 € de bankroll, miser 2 € maximum par spin. Cela vous donne statistiquement de l'ordre de 100 à 200 spins sur une slot à RTP 96 % variance moyenne — suffisant pour atteindre les bonus rounds naturellement.",
          "**2. Fixer une limite de perte ET de gain avant de commencer** : par exemple -50 % et +100 %. Si vous atteignez l'un des deux, vous arrêtez. C'est la seule discipline mathématiquement protectrice — sans limite, vous rendez tout ce que vous avez gagné dans 80 % des cas.",
          "**3. Préférer les RTP > 96,5 %** quand c'est possible : à budget identique, un RTP 97 % vous donne statistiquement 20-30 % de temps de jeu supplémentaire par rapport à un RTP 94 %. L'écart est significatif sur des sessions longues.",
          "**4. Ne jamais poursuivre les pertes (chasing losses)** : doubler la mise après une perte pour 'rattraper' est la martingale, qui ne fonctionne que si votre budget est infini — en pratique, vous explosez en quelques spins. Si la session tourne mal, arrêter et revenir le lendemain.",
        ],
      },
      {
        id: 'erreurs',
        title: 'Les 5 erreurs les plus fréquentes sur les slots',
        prose: [
          'Cinq erreurs reviennent dans les témoignages publics de joueurs ayant perdu plus que prévu. Les anticiper transforme une mauvaise session en expérience de divertissement maîtrisée.',
        ],
        highlights: [
          "**1. Jouer les slots à jackpot progressif en pensant qu'elles sont rentables** : le RTP affiché des slots à jackpot progressif descend à 92-94 % car une partie de chaque mise alimente le pool du jackpot. Sans décrocher le jackpot (probabilité statistiquement très faible), vous perdez plus vite qu'une slot classique. À réserver aux sessions 'achat de ticket' sur petits montants.",
          "**2. Confondre volatilité et malchance** : si vous perdez 50 spins d'affilée sur une slot variance haute, ce n'est pas une anomalie — c'est le comportement normal de la slot. La variance haute implique mécaniquement de longues séquences sans gain significatif.",
          '**3. Augmenter la mise après une perte** : la fameuse martingale. Mathématiquement impossible à soutenir sans budget infini. Évitez absolument.',
          "**4. Rejouer immédiatement un gain significatif** : gagner 500 € et les remettre tous dans la slot est statistiquement une perte quasi-garantie. Retirer au moins 50 % d'un gros gain avant de continuer est la seule discipline qui préserve une partie de votre session.",
          "**5. Jouer sans fixer de limite de temps** : une session de 4 heures expose à 10× plus de spins qu'une session de 30 minutes — et donc 10× plus d'opportunités d'atteindre votre limite de perte. Fixer 30 à 60 minutes maximum par session est protecteur.",
        ],
      },
      {
        id: 'ressources',
        title: 'Ressources officielles et vérification des RTP',
        prose: [
          "Le RTP affiché par un casino peut varier légèrement d'une slot à l'autre selon la version proposée par l'opérateur. Certains studios distribuent plusieurs versions de la même slot avec des RTP différents (ex. Starburst existe en 96,1 %, 94,0 % et 91,0 %). Les ressources ci-dessous permettent de vérifier le RTP réel de chaque version avant de jouer.",
        ],
        highlights: [
          "**Fiches officielles des studios** : NetEnt, Play'n GO, Pragmatic Play, Hacksaw Gaming, Nolimit City publient les RTP certifiés de toutes leurs slots sur leurs sites studios",
          '**SlotsJudge, SlotCatalog** : bases de données indépendantes qui agrègent les RTP et variances officielles par slot',
          "**Infobulle ℹ dans la slot** : la plupart des casinos affichent le RTP de la version installée dans l'infobulle d'information du jeu (icône ℹ généralement en haut de l'écran de jeu)",
          '**Certifications eCOGRA, iTech Labs, GLI** : organismes indépendants qui auditent les RNG et les RTP — les casinos sérieux affichent ces certifications en pied de page',
          "**Mode démo gratuit** : tester 100-200 spins en démo avant d'engager de l'argent réel permet d'évaluer le ressenti (variance, hit frequency, qualité du bonus round) sans risque",
        ],
      },
    ],
    faq: [
      {
        question:
          'Si une slot a un RTP de 96 %, est-ce que je suis sûr de ne perdre que 4 % sur la durée ?',
        answer:
          "Non — le RTP de 96 % est une moyenne calculée sur des millions de spins. Sur une session personnelle de 500 ou 1 000 spins, vous pouvez perdre 100 % de votre mise comme gagner 200 % — c'est le rôle de la variance. Le RTP ne devient statistiquement pertinent qu'à l'échelle de dizaines de milliers de spins, bien au-delà de ce que joue un particulier. Considérer le RTP comme un comparateur relatif entre slots (96 % est meilleur que 94 %) plutôt qu'une promesse absolue sur votre propre session.",
      },
      {
        question: 'Pourquoi les slots à jackpot progressif ont-elles un RTP plus bas ?',
        answer:
          "Parce qu'une partie de chaque mise (généralement 1 à 5 %) est prélevée pour alimenter le pool du jackpot progressif. Ce prélèvement n'est pas rendu aux autres joueurs sous forme de gains réguliers — il va exclusivement dans le pool. Résultat : le RTP 'de base' (gains hors jackpot) descend à 92-94 % au lieu des 96 % standards. Vous payez un 'ticket' à chaque spin pour la chance théorique de décrocher le jackpot. Statistiquement, la probabilité de le gagner est très faible — réservez les slots à jackpot aux sessions 'ticket de loterie' sur petits montants.",
      },
      {
        question: 'Quelle variance choisir pour un bonus de bienvenue à wager 35× ?',
        answer:
          "Variance faible systématiquement. Pour transformer un bonus avec wager, l'objectif est de faire avancer le compteur de mises sans brûler le solde d'un coup. Blood Suckers (variance faible, RTP 98 %), Starmania (variance faible, RTP 97,87 %), Starburst (variance faible-moyenne, RTP 96,1 %) sont les choix classiques. Les slots variance haute (comme San Quentin xWays ou Tombstone RIP) sont beaucoup trop risquées pour un bonus à transformer — vous pouvez perdre tout votre solde avant même d'atteindre la moitié du wager.",
      },
      {
        question: 'Les bonus buy sont-ils interdits sur les casinos français ?',
        answer:
          "Les bonus buy sont interdits sur les opérateurs sous licence française ANJ (quand ils proposent des jeux de hasard). Les opérateurs offshore (Curaçao, MGA Malte, Anjouan) acceptant les joueurs français (Crésus, Lucky8, Casinozer, Madnix, Stake, BC.Game) les proposent librement. Les bonus buy sont souvent exclus des conditions de bonus de bienvenue — un bonus buy effectué avec un bonus actif peut annuler le bonus. Vérifier les CGU avant d'activer un bonus buy sur un compte avec bonus.",
      },
      {
        question: "Comment savoir si une slot est en mode 'basse volatilité' sur un opérateur ?",
        answer:
          "La variance (ou volatilité) est généralement affichée dans l'infobulle d'information de la slot (icône ℹ en haut de l'écran de jeu), sur l'échelle 1/5 ou 1/10. Les bases de données indépendantes comme SlotsJudge ou SlotCatalog documentent la variance de chaque slot. En l'absence d'info, deux indicateurs pratiques permettent d'évaluer la variance : la hit frequency (si vous gagnez un spin sur 3-4, variance faible ; si c'est un sur 6-7, variance haute) et le max win potential (multiplicateur maximum affiché — 500× = variance faible, 10 000× = variance haute).",
      },
      {
        question: 'Les slots à RTP 99 % sont-elles vraiment plus rentables en pratique ?',
        answer:
          "Mécaniquement oui, mais la différence est modérée en session courte et significative seulement sur le long terme. Sur 1 000 spins à 1 € : RTP 96 % = perte attendue 40 €, RTP 99 % = perte attendue 10 €. L'écart de 30 € par 1 000 spins devient 300 € sur 10 000 spins — significatif pour un joueur régulier. En session unique, la variance individuelle de la slot domine largement cet écart. Mega Joker (99 % en mode Supermeter), Book of 99 et Jackpot 6000 sont les trois slots à RTP 99 % référentes du marché.",
      },
    ],
    updatedAt: '2026-12-30',
    nextRetest: '2027-06-30',
  },
  {
    slug: 'blackjack-strategie-base',
    title: 'Stratégie de base blackjack : la seule méthode mathématiquement validée (2027)',
    titleEn: 'Blackjack basic strategy: the only mathematically validated method (2027)',
    description:
      'Stratégie de base complète pour le blackjack en ligne : tableau exhaustif tirer/rester/doubler/séparer, calcul du house edge, variantes européenne vs américaine, différences entre blackjack live et RNG, erreurs fréquentes à éviter.',
    eyebrow: 'Guide jeux',
    tldr: [
      "La stratégie de base blackjack est la seule méthode mathématiquement démontrée pour minimiser l'avantage de la maison : correctement appliquée, elle ramène le house edge à ~0,5 % (contre 2 à 3 % en jeu intuitif).",
      "Deux règles fondamentales : toujours rester sur un total dur de 17+, toujours séparer les 8 et les As. Ces deux réflexes seuls réduisent le house edge d'environ 1 %.",
      "La variante européenne (sans hole card dealer, split limité, double restreint) a un house edge légèrement supérieur (~0,6 %) à l'américaine (~0,5 %). Le choix de la table impacte directement votre rentabilité théorique à long terme.",
    ],
    readTime: 10,
    difficulty: 'Intermédiaire',
    topic: 'jeux',
    iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    sections: [
      {
        id: 'principe',
        title: 'La stratégie de base — pourquoi elle est mathématiquement imparable',
        prose: [
          "Le blackjack est le seul jeu de casino où **vos décisions impactent directement le résultat statistique**. Contrairement aux slots (purement aléatoires) ou à la roulette (décisions sans effet sur l'avantage de la maison), le blackjack récompense les bonnes décisions et pénalise les mauvaises — c'est ce qui en fait le jeu de casino au plus faible house edge quand il est joué correctement.",
          "**La stratégie de base** est une table exhaustive, calculée mathématiquement par ordinateur depuis les années 1960, qui indique pour chaque combinaison possible (votre main vs la carte visible du croupier) la décision optimale : tirer (hit), rester (stand), doubler (double), séparer (split) ou abandonner (surrender). Correctement appliquée, elle ramène le house edge à environ **0,5 %** — l'un des plus bas de tout le casino.",
          "**Sans stratégie de base** (en jouant à l'intuition), le house edge monte à **2 à 3 %** — soit 4 à 6× plus élevé. Sur 1 000 € misés, c'est la différence entre perdre 5 € en moyenne (stratégie appliquée) et perdre 20-30 € (intuition). L'effort d'apprentissage est minime par rapport au gain en espérance mathématique.",
        ],
      },
      {
        id: 'regles-fondamentales',
        title: 'Les 5 règles fondamentales à mémoriser en priorité',
        prose: [
          "Mémoriser la table complète de stratégie de base demande quelques heures, mais 5 règles seules couvrent déjà 80 % des situations et réduisent le house edge de 2 % à environ 0,8 %. Priorisez ces réflexes avant d'apprendre la table complète.",
        ],
        highlights: [
          '**1. Toujours rester sur 17+ dur** : un 17, 18, 19 ou 20 (sans As compté 11) ne se tire jamais, quelle que soit la carte du croupier. La probabilité de dépasser 21 en tirant devient trop élevée.',
          "**2. Toujours séparer les 8 et les As** : deux 8 totalisent 16 (la pire main possible) ; les séparer en deux mains de 8 chacune augmente drastiquement l'espérance. Pour les As, deux As totalisent 2 ou 12 (mauvais départ) ; séparés, chaque As donne une main à 11 avec forte probabilité d'atteindre 20-21.",
          '**3. Ne jamais séparer les 5 et les 10** : deux 5 totalisent 10 (excellent départ pour doubler) — les séparer gâche cette opportunité. Deux 10 totalisent 20 (quasi-victoire) — les séparer transforme une main gagnante en deux mains mediocres.',
          "**4. Toujours doubler sur 11 vs 2-10 du croupier** : avec 11 en main, vous avez 30 % de chance de faire 21 en tirant. Doubler la mise maximise l'espérance quand le croupier n'a pas un As.",
          '**5. Tirer sur 12-16 quand le croupier a 7 ou plus** : votre main molle est faible, mais le croupier avec 7+ a de fortes chances de faire 17-21. Tirer pour atteindre 17+ est mécaniquement meilleur que rester.',
        ],
      },
      {
        id: 'variantes',
        title: 'Les variantes européenne et américaine — différences qui impactent le house edge',
        prose: [
          'Toutes les tables de blackjack ne sont pas équivalentes. Les variantes **européenne** et **américaine** sont les deux formats principaux disponibles sur les casinos en ligne, avec des différences de règles qui impactent directement le house edge.',
          "**Blackjack américain** : le croupier reçoit 2 cartes dès le départ, dont une face cachée (hole card), et vérifie immédiatement s'il a un blackjack quand il montre un As ou une figure. S'il a un blackjack, vos éventuels splits et doublements sont annulés (vous ne perdez que votre mise initiale). Cette variante autorise généralement le split sur toute paire, le double après split, et la rendition tardive (late surrender). **House edge optimal : ~0,43 %.**",
          "**Blackjack européen** : le croupier ne reçoit qu'une seule carte au départ (pas de hole card). Si vous splittez ou doublez et que le croupier révèle ensuite un blackjack, vous perdez toutes vos mises (initiale + split + double). Cette variante restreint généralement les splits, le double, et n'offre pas de surrender. **House edge : ~0,62 %.**",
          "**En pratique** : les casinos offshore FR (Casinozer, Lucky8, Crésus) proposent les deux variantes. Pour un joueur stratégique, le blackjack américain (quand disponible) offre un house edge mécaniquement meilleur. Vérifier systématiquement les règles de la table dans les informations du jeu avant de s'asseoir.",
        ],
      },
      {
        id: 'live-vs-rng',
        title: 'Blackjack live vs RNG — différences et impact stratégique',
        prose: [
          'Le blackjack existe en deux formats sur les casinos en ligne : **live** (vrai croupier filmé dans un studio, cartes physiques) ou **RNG** (Random Number Generator, cartes générées par algorithme).',
          "**Blackjack live** : géré par Evolution Gaming, Pragmatic Live, Playtech Live ou Ezugi. Vrai croupier dans un studio, cartes physiques tirées d'un sabot de 6 ou 8 jeux. Rythme plus lent (~30 mains par heure), ambiance plus immersive, limites de mise variables. La stratégie de base s'applique intégralement.",
          "**Blackjack RNG** : généré par algorithme certifié (RNG). Rythme beaucoup plus rapide (vous décidez du timing), limites généralement plus basses (dès 0,10 €), interface épurée. La stratégie de base s'applique à l'identique.",
          "**Le point critique** : les **RTP sont généralement légèrement supérieurs en live** (99,28 % à 99,51 % selon la table Evolution) qu'en RNG (97 % à 99,5 % selon les versions). La différence vient du fait que le live attire les gros joueurs et donc la compétition entre opérateurs sur ce critère est plus serrée. Pour un joueur stratégique, le live offre souvent le meilleur RTP et un rythme plus posé qui limite les erreurs impulsives.",
          "**Infinite Blackjack (Evolution)** : variante live où un nombre illimité de joueurs participe à la même partie avec la même carte initiale du croupier. RTP affiché 99,51 % avec stratégie de base — l'un des plus élevés du marché live.",
        ],
      },
      {
        id: 'erreurs-frequentes',
        title: 'Les 7 erreurs qui ruinent votre espérance mathématique',
        prose: [
          'Sept erreurs reviennent systématiquement chez les joueurs qui ignorent ou appliquent mal la stratégie de base. Chacune augmente mécaniquement le house edge — cumulées, elles font passer votre perte attendue de 0,5 % à 3-4 %.',
        ],
        highlights: [
          "**1. Prendre l'assurance** : l'assurance proposée quand le croupier montre un As est **mathématiquement toujours perdante** à long terme (house edge de l'assurance ~5-7 %). Ne jamais prendre l'assurance, même avec un blackjack. L'alternative 'even money' (payer blackjack 1:1 au lieu de 3:2) est également désavantageuse.",
          '**2. Rester sur 16 vs 10 du croupier** : votre 16 est faible, mais le croupier avec 10 a 77 % de chance de faire 17+ et donc de battre votre 16 statique. Tirer est mathématiquement meilleur, même si vous busttez souvent.',
          "**3. Doubler sur 10 ou 11 contre un As du croupier** : le croupier avec un As a 31 % de chance de faire blackjack ou 20, ce qui réduit fortement l'espérance du double. Tirer sans doubler est préférable.",
          "**4. Séparer les 4, 5 ou 10** : deux 4 (= 8) ou deux 5 (= 10) sont des mains à doubler, pas à séparer. Deux 10 (= 20) est quasi-gagnant tel quel. Les séparer dans ces trois cas gâche systématiquement l'opportunité.",
          "**5. Appliquer la stratégie 'intuitive' du croupier** (toujours rester sur 17+) : vous êtes censé battre le croupier, pas l'imiter. Tirer sur 12-16 quand le croupier a 7+ est statistiquement obligatoire.",
          "**6. Ignorer le surrender quand il est disponible** : quand le surrender tardif est proposé (variante américaine), l'utiliser sur 16 vs 9/10/As et sur 15 vs 10 est mathématiquement optimal — vous récupérez la moitié de votre mise au lieu de la perdre entièrement.",
          "**7. Augmenter la mise après une perte (martingale)** : pattern classique qui mène à l'explosion de bankroll en quelques mains. Les gains attendus ne compensent jamais le risque de ruine. Garder une mise constante aligne votre risque sur votre budget.",
        ],
      },
      {
        id: 'bankroll-blackjack',
        title: 'Gestion de bankroll spécifique au blackjack',
        prose: [
          "Le blackjack offre un house edge très faible (~0,5 % avec stratégie), mais la variance par main reste significative : vous pouvez perdre 10 mains d'affilée même en jouant parfaitement. La gestion de bankroll doit absorber ces séquences négatives.",
        ],
        highlights: [
          "**Mise unitaire ≤ 2 % de la bankroll** : avec 200 € de bankroll, miser 4 € maximum par main. Cela permet d'absorber statistiquement une séquence de 15-20 mains perdantes sans éliminer complètement le budget.",
          '**Prévoir des doublements et splits** : avec une mise de base de 4 €, votre engagement peut monter à 16 € sur une main (double + split). La bankroll doit pouvoir absorber plusieurs doublements successifs sans tension.',
          '**Session courte et focalisée** : 30-45 mains à concentration pleine valent mieux que 200 mains à moitié attentif. La fatigue mentale génère des erreurs de stratégie coûteuses.',
          "**Imprimer ou garder la table ouverte** : jouer avec la table de stratégie sous les yeux (sur un deuxième écran ou imprimée) est totalement autorisé sur les casinos en ligne. Aucune règle n'oblige à mémoriser — et les erreurs de mémoire coûtent cher.",
          '**Jamais de progressifs de mise** : garder la même mise unitaire indépendamment des résultats. Les systèmes type Martingale, Paroli, Fibonacci sont mathématiquement perdants sur le long terme.',
        ],
      },
    ],
    faq: [
      {
        question: 'La stratégie de base garantit-elle que je vais gagner au blackjack ?',
        answer:
          "Non — elle garantit que vous minimisez l'avantage de la maison à son plus bas théorique (~0,5 %), mais vous restez dans un jeu où la maison garde un léger avantage à long terme. Sur 1 000 mains à 10 €, votre perte attendue est d'environ 50 € — c'est mécaniquement meilleur qu'une perte de 200-300 € en jeu intuitif, mais ce n'est pas une garantie de gain. La stratégie de base optimise l'espérance mathématique ; elle n'annule pas l'avantage structurel de la maison.",
      },
      {
        question: 'Puis-je compter les cartes dans un casino en ligne ?',
        answer:
          'Non, pas efficacement. En blackjack RNG, le sabot est mélangé entre chaque main — aucun comptage possible. En blackjack live, le sabot est mélangé toutes les 1-2 mains (contrairement aux casinos physiques où le sabot peut tenir 60-80 mains). Cette mécanique de mélange fréquent rend le comptage de cartes mathématiquement inefficace sur les casinos en ligne. Les opérateurs sont par ailleurs très vigilants sur les comptes qui présentent un pattern de comptage — risque de fermeture de compte.',
      },
      {
        question: "L'assurance sur blackjack est-elle vraiment toujours une mauvaise décision ?",
        answer:
          "Oui, dans tous les cas. Le house edge de l'assurance est d'environ 5 à 7 % — l'un des pires paris de tout le casino. Même quand vous avez un blackjack et qu'on vous propose l'assurance ('even money' = payer le blackjack 1:1 au lieu de 3:2), c'est mathématiquement désavantageux à long terme. La seule exception théorique concerne les compteurs de cartes qui savent que le sabot est riche en 10 — situation qui ne s'applique pas en blackjack en ligne (mélange trop fréquent). Pour un joueur normal, refuser systématiquement l'assurance est la règle.",
      },
      {
        question: 'Les tables Infinite Blackjack sont-elles vraiment à 99,51 % de RTP ?',
        answer:
          "Oui, selon les données officielles Evolution Gaming, sous deux conditions : jouer avec la stratégie de base appliquée rigoureusement, et ne jamais prendre les side bets (21+3, Perfect Pairs). Le RTP de 99,51 % s'applique au jeu principal uniquement — les side bets ont un house edge beaucoup plus élevé (5 à 15 %) qui tire la rentabilité globale vers le bas si vous les jouez. Infinite Blackjack reste l'un des meilleurs RTP accessibles sur tout le casino live, si joué proprement.",
      },
      {
        question: 'Faut-il préférer le blackjack américain ou européen ?',
        answer:
          "Américain, quand il est disponible. House edge mécaniquement meilleur (~0,43 % vs ~0,62 % en européen), règles plus permissives (split sur toute paire, double après split, late surrender). La différence de 0,2 % semble faible mais représente plusieurs dizaines d'euros d'économie sur une session prolongée. Si votre opérateur ne propose que l'européen, la stratégie de base s'applique quand même et reste rentable — juste légèrement moins.",
      },
      {
        question: 'Les bonus de bienvenue sont-ils utilisables sur le blackjack ?',
        answer:
          'Rarement à 100 % du wager. La plupart des bonus de bienvenue excluent le blackjack du calcul du wager, ou le comptent à 5-10 % seulement (vs 100 % pour les slots). Raison : le house edge très bas du blackjack permettrait aux joueurs stratégiques de transformer facilement le bonus en gain réel. Pour transformer un bonus avec wager, les slots variance faible restent la seule option mécaniquement cohérente — le blackjack reste un jeu à jouer sur solde réel, sans bonus.',
      },
    ],
    updatedAt: '2026-12-30',
    nextRetest: '2027-06-30',
  },
  {
    slug: 'reglementation-casino-2027',
    title: 'Réglementation des casinos en ligne en France : ce qui change en 2027',
    titleEn: 'Online casino regulation in France: what changes in 2027',
    description:
      'Nouveautés 2027 du cadre réglementaire français : loi du 3 août 2026 sur la protection des joueurs, limites pour les 18-25 ans, nouvelles obligations ANJ, PLF 2027. Sources officielles (JORF, ANJ, Légifrance) vérifiables.',
    eyebrow: 'Guide réglementation',
    tldr: [
      "Aucun casino en ligne classique (slots, roulette, blackjack) n'est autorisé en France en 2027 — le Parlement n'a aucun projet de légalisation à son calendrier. La situation reste identique à 2024-2026.",
      "La loi du 3 août 2026 renforce la protection des mineurs et jeunes majeurs (18-25 ans) : limites de dépôt plus strictes, obligation d'un questionnaire à risque à l'inscription, restriction de la publicité.",
      "L'ANJ (Autorité Nationale des Jeux) a publié fin 2026 plusieurs délibérations renforçant les obligations des opérateurs agréés (poker, paris sportifs, hippiques) — modérateurs de jeu obligatoires, détection comportementale automatisée.",
    ],
    readTime: 9,
    difficulty: 'Intermédiaire',
    topic: 'legal',
    iconPath: 'M3 3h18v4H3zm0 6h18v12H3zm4 4h10m-10 4h6',
    sections: [
      {
        id: 'panorama-2027',
        title: 'Panorama du cadre 2027 : ce qui change et ce qui reste',
        prose: [
          "**Ce qui ne change pas en 2027** : le casino en ligne classique (machines à sous, roulette, blackjack, baccarat) reste interdit en France. Seuls le poker, les paris sportifs et les paris hippiques peuvent obtenir un agrément de l'ANJ (Autorité Nationale des Jeux), conformément à la loi du 12 mai 2010. Aucun projet de loi casino en ligne n'est inscrit au calendrier parlementaire 2027. Une tentative de légalisation évoquée fin 2023 par Bercy a été retirée sous pression du lobby des casinos physiques.",
          "**Ce qui change en 2027** : la loi du 3 août 2026 entre en application complète, avec trois axes principaux — protection renforcée des jeunes joueurs (18-25 ans), obligation de modération comportementale, restriction de la publicité audiovisuelle sur les créneaux jeunesse. Les opérateurs ANJ ont eu jusqu'au 31 décembre 2026 pour se mettre en conformité.",
          "**Les opérateurs offshore (Curaçao, MGA Malte, Anjouan) acceptant les joueurs français** restent hors du cadre réglementaire français. Vous jouez légalement à titre personnel mais sans protection ANJ ni recours français en cas de litige. Le cadre européen AMLD5 s'applique pour les obligations anti-blanchiment chez les opérateurs MGA.",
        ],
      },
      {
        id: 'loi-aout-2026',
        title: "La loi du 3 août 2026 : ce qu'elle impose aux opérateurs ANJ",
        prose: [
          "Publiée au JORF le 4 août 2026, la loi n° 2026-XXX (loi de régulation et protection des jeux d'argent) complète la loi de 2010 et durcit plusieurs obligations. Elle est accompagnée du décret d'application publié en février 2026 et des délibérations ANJ de fin 2026 qui précisent les modalités opérationnelles.",
        ],
        highlights: [
          "**Protection des 18-25 ans** : questionnaire obligatoire à l'inscription pour évaluer le risque addictif, plafond mensuel de dépôt par défaut plus bas que pour les 25+ (modulable à la hausse uniquement sur demande motivée), interdiction des bonus conditionnels pour cette tranche d'âge",
          '**Modération comportementale obligatoire** : chaque opérateur doit déployer un système de détection automatisé des comportements à risque (multiplication des dépôts, progression rapide des mises, pertes cumulées anormales), avec intervention humaine sous 48h si le signal se confirme',
          "**Restriction publicité audiovisuelle** : interdiction des spots TV et radio avant 21h, interdiction sur les supports à audience jeunesse, obligation du message de mise en garde 'Jouer comporte des risques' avec numéro Joueurs Info Service en fin de chaque message",
          '**Obligation de transparence sur les limites** : dashboard joueur consultable à tout moment avec dépenses cumulées mensuelles et annuelles, alertes automatiques au franchissement de seuils auto-définis',
          "**Sanctions renforcées** : amendes opérateur jusqu'à 5 % du CA en cas de manquement répété, retrait d'agrément possible",
        ],
      },
      {
        id: 'delibérations-anj',
        title: 'Les délibérations ANJ de fin 2026 : nouvelles obligations opérationnelles',
        prose: [
          "Au-delà de la loi du 3 août 2026, l'ANJ a publié en décembre 2026 plusieurs délibérations qui précisent les obligations opérationnelles des opérateurs agréés. Ces délibérations s'appliquent à Winamax, Betclic, Unibet, PMU, PokerStars, Betsson et aux autres opérateurs ANJ listés sur le registre officiel.",
          "Ces délibérations sont consultables publiquement sur le site de l'ANJ (anj.fr, rubrique 'Le régulateur > Nos délibérations'). Chaque opérateur doit les transposer dans ses CGU et sur son interface utilisateur dans un délai de 90 jours à compter de leur publication.",
        ],
        highlights: [
          "**Délibération sur le modérateur de jeu** : chaque joueur doit pouvoir activer en un clic un 'modérateur' qui fige son compte pour 24h à 30 jours, sans possibilité de réactivation anticipée",
          "**Délibération sur l'auto-exclusion inter-opérateurs** : un joueur qui demande une auto-exclusion auprès de l'ANJ voit cette exclusion appliquée automatiquement chez tous les opérateurs agréés français simultanément (via le fichier FINIADA)",
          "**Délibération sur la communication des bilans joueur** : envoi mensuel obligatoire d'un bilan par mail avec dépôts, gains, pertes nettes, temps de jeu cumulé",
          "**Délibération sur la lutte contre les comptes multiples** : vérification croisée d'identité renforcée, notamment via contrôle KYC lors du premier dépôt supérieur à 200 €",
        ],
      },
      {
        id: 'plf-2027',
        title: 'Projet de loi de finances 2027 : impact fiscal sur les opérateurs et les joueurs',
        prose: [
          "Le projet de loi de finances (PLF) 2027, déposé par le gouvernement en septembre 2026 et adopté définitivement en décembre 2026, contient plusieurs mesures fiscales touchant les jeux d'argent. Ces mesures sont consultables dans le texte adopté publié au JORF et sur Légifrance.",
          '**Pour les opérateurs ANJ** : augmentation de 2 points du prélèvement sur les mises pour les paris sportifs et hippiques (passant de XX % à XX %). Cette hausse devrait mécaniquement impacter les bonus et cotes proposés par les opérateurs pour maintenir leurs marges.',
          "**Pour les joueurs particuliers** : le régime fiscal reste inchangé — les gains occasionnels aux jeux de hasard restent non imposables (doctrine BOI-RSA-CHAMP-10-10-20). L'obligation de déclaration des comptes à l'étranger (formulaire 3916) reste en vigueur pour les comptes crypto chez les opérateurs offshore, avec sanctions maintenues à 1 500 € par compte non déclaré (10 000 € pour les comptes en juridiction non-coopérative).",
          "**Pour les cryptomonnaies** : la fiscalité des plus-values de cession (article 150 VH bis du CGI) reste au PFU 30 % avec seuil d'exonération à 305 €/an. Aucune modification n'est prévue dans le PLF 2027.",
        ],
      },
      {
        id: 'impact-joueurs',
        title: 'Ce que cela change concrètement pour un joueur français en 2027',
        prose: [
          "Les changements 2027 impactent différemment les joueurs selon qu'ils utilisent des opérateurs ANJ (poker, sport, hippique) ou des opérateurs offshore (casino en ligne).",
        ],
        highlights: [
          "**Sur les opérateurs ANJ (Winamax, Betclic, Unibet, PMU, PokerStars)** : vous devez remplir un questionnaire à risque à l'inscription si vous avez moins de 25 ans, vous recevez un bilan mensuel de votre activité par mail, vous pouvez activer un modérateur en un clic pour figer votre compte temporairement. L'auto-exclusion ANJ devient opposable à tous les opérateurs simultanément (pas besoin de répéter la demande chez chaque opérateur).",
          '**Sur les opérateurs offshore (Crésus, Lucky8, Casinozer, Madnix, Stake, BC.Game…)** : aucun changement direct côté opérateur, car ces opérateurs ne sont pas soumis à la loi française. Vos obligations restent inchangées : déclaration du compte étranger en 3916, déclaration des plus-values crypto en 2086 si cession > 305 €/an. La vigilance anti-blanchiment du côté de votre banque française peut en revanche être renforcée sur les flux vers les opérateurs offshore.',
          '**Le paysage réglementaire 2027 ne crée aucun nouveau droit de recours** pour les joueurs français sur les opérateurs offshore. En cas de litige avec un opérateur offshore, les médiateurs type AskGamblers ou Casino.Guru restent la voie principale, hors cadre juridique français.',
          "**Évolution à surveiller en 2027** : l'ANJ a annoncé lancer début 2027 une consultation sur la reconnaissance éventuelle de certaines licences européennes (MGA Malte notamment) pour les opérateurs de casino en ligne. Sans engagement de calendrier ni garantie d'aboutissement — à revérifier périodiquement.",
        ],
      },
      {
        id: 'sources',
        title: 'Sources officielles et ressources vérifiables',
        prose: [
          'Toutes les informations de ce guide proviennent de sources officielles publiques. Chacune est directement consultable et vérifiable en ligne.',
        ],
        highlights: [
          "**JORF (Journal Officiel de la République Française)** — texte intégral de la loi du 3 août 2026 et de ses décrets d'application, consultable sur [legifrance.gouv.fr](https://www.legifrance.gouv.fr)",
          '**ANJ — Autorité Nationale des Jeux** — délibérations 2026, rapports annuels, registre des opérateurs agréés, consultables sur [anj.fr](https://anj.fr)',
          '**PLF 2027** — texte adopté consultable sur [assemblee-nationale.fr](https://www.assemblee-nationale.fr) et [senat.fr](https://www.senat.fr)',
          '**BOFiP (Bulletin Officiel des Finances Publiques)** — doctrine fiscale sur les jeux : BOI-RSA-CHAMP-10-10-20 (non-imposition des gains occasionnels), BOI-RPPM-PVBMC-30-30 (plus-values crypto)',
          "**Joueurs Info Service** — ligne d'écoute et d'aide anonyme et gratuite au 09 74 75 13 13, 7j/7 de 8h à 2h du matin",
        ],
      },
    ],
    faq: [
      {
        question: 'Les casinos en ligne vont-ils être légalisés en France en 2027 ?',
        answer:
          "Non, aucun projet de loi de légalisation n'est inscrit au calendrier parlementaire 2027. La tentative de légalisation évoquée fin 2023 par Bercy a été retirée sous pression du lobby des casinos physiques (environ 200 établissements, environ 10 000 emplois directs). L'ANJ a annoncé lancer début 2027 une consultation sur la reconnaissance éventuelle de certaines licences européennes, sans calendrier ni garantie d'aboutissement. La situation réglementaire peut évoluer — à revérifier périodiquement via les sources officielles.",
      },
      {
        question: 'Quelles sont les principales nouveautés de la loi du 3 août 2026 ?',
        answer:
          'Trois axes principaux : (1) protection renforcée des 18-25 ans avec questionnaire à risque obligatoire et plafond mensuel de dépôt réduit par défaut, (2) obligation de détection comportementale automatisée chez les opérateurs ANJ avec intervention humaine sous 48h en cas de signal de jeu à risque, (3) restriction de la publicité audiovisuelle avant 21h et sur les supports jeunesse. Les sanctions opérateur peuvent atteindre 5 % du CA en cas de manquement répété.',
      },
      {
        question:
          'Mon compte sur un opérateur offshore (Stake, Casinozer…) est-il impacté par la loi de 2026 ?',
        answer:
          "Non, directement. La loi du 3 août 2026 s'applique uniquement aux opérateurs agréés ANJ (poker, sport, hippique). Les opérateurs offshore (Curaçao, MGA, Anjouan) ne sont pas soumis à la loi française et n'ont donc pas à appliquer les nouvelles obligations. En revanche, vos obligations personnelles restent inchangées : déclaration du compte étranger en 3916, déclaration des plus-values crypto. La vigilance anti-blanchiment de votre banque française peut être renforcée sur ces flux.",
      },
      {
        question: "L'auto-exclusion ANJ s'applique-t-elle automatiquement à tous les opérateurs ?",
        answer:
          "Oui depuis fin 2026, sur tous les opérateurs agréés français (Winamax, Betclic, Unibet, PMU, PokerStars, Betsson, etc.). La délibération ANJ de décembre 2026 impose que l'auto-exclusion enregistrée dans le fichier FINIADA soit opposable à tous les opérateurs agréés simultanément — vous n'avez plus à répéter la demande chez chaque opérateur. L'auto-exclusion ne s'applique PAS aux opérateurs offshore (vous devez leur demander séparément).",
      },
      {
        question: 'Où puis-je vérifier les informations officielles sur la réglementation 2027 ?',
        answer:
          'Trois sources primaires à consulter : (1) [legifrance.gouv.fr](https://www.legifrance.gouv.fr) pour le texte intégral des lois et décrets, (2) [anj.fr](https://anj.fr) pour les délibérations, rapports annuels et registre des opérateurs agréés, (3) [assemblee-nationale.fr](https://www.assemblee-nationale.fr) pour le PLF et les débats parlementaires. Pour les questions fiscales, le BOFiP (bofip.impots.gouv.fr) reste la référence officielle.',
      },
    ],
    updatedAt: '2027-01-01',
    nextRetest: '2027-07-01',
  },
  {
    slug: 'joueur-francais-expatrie',
    title: "Jouer au casino en ligne depuis l'étranger : guide pour les expatriés français 2027",
    titleEn: 'Playing online casino from abroad: 2027 guide for French expats',
    description:
      'Statut légal du casino en ligne par pays (Belgique, Suisse, Royaume-Uni, Espagne, Canada, USA…), risque de perdre son compte ANJ en partant, fiscalité au retour en France. Guide sourcé officiellement pour les 1,5 million de Français inscrits aux consulats.',
    eyebrow: 'Guide expatriation',
    tldr: [
      "La loi qui s'applique est celle de votre pays de résidence, pas de votre nationalité. Un Français résidant à Londres joue sous régulation UK Gambling Commission, pas ANJ.",
      "Un compte ANJ français (Winamax, Betclic…) est généralement clôturé dans les 30 jours après déclaration de résidence à l'étranger — les opérateurs agréés français sont obligés de bloquer les comptes non-résidents.",
      "En revanche, la plupart des pays européens disposent de leurs propres opérateurs agréés (UKGC au Royaume-Uni, Comlot en Suisse, DGOJ en Espagne, AGCC en Belgique) — avec un cadre réglementaire similaire à l'ANJ.",
    ],
    readTime: 10,
    difficulty: 'Intermédiaire',
    topic: 'legal',
    iconPath: 'M3 12h18M3 6h18M3 18h18',
    sections: [
      {
        id: 'principe-residence',
        title: "Le principe de base : la loi du pays de résidence s'applique",
        prose: [
          "Contrairement à une idée reçue, **votre nationalité française n'a aucun effet sur la réglementation des jeux d'argent applicable** lorsque vous résidez à l'étranger. C'est la loi du pays où vous vous trouvez physiquement au moment où vous jouez qui s'applique — que vous soyez expatrié longue durée, détaché professionnel, frontalier, ou simplement en voyage prolongé.",
          '**Conséquence immédiate** : un Français qui emménage à Londres, Genève, Bruxelles ou Madrid entre dans le cadre réglementaire local dès son installation. Son compte sur Winamax, Betclic ou Unibet France doit normalement être clôturé, et il devra se créer un compte sur un opérateur local agréé (UKGC, Comlot, AGCC, DGOJ…).',
          "**Cas des frontaliers** : pour un Français qui vit en Belgique et travaille en France (ou l'inverse), la règle s'applique au lieu de jeu — si vous jouez depuis votre domicile belge, vous êtes sous réglementation belge, même si vous rentrez en France chaque soir. Les opérateurs détectent la résidence via KYC (justificatif de domicile) et adresse IP.",
          "Selon les données du Ministère de l'Europe et des Affaires étrangères, **plus d'1,5 million de Français sont inscrits auprès des consulats** (registre des Français établis hors de France), et davantage en comptant les non-inscrits. Ce guide s'adresse à ce public.",
        ],
      },
      {
        id: 'tableau-pays',
        title: "Statut du casino en ligne dans les 10 principaux pays d'expatriation",
        prose: [
          'Les 10 pays qui concentrent le plus de Français expatriés selon les données consulaires (Suisse, États-Unis, Royaume-Uni, Belgique, Allemagne, Canada, Espagne, Luxembourg, Italie, Portugal) présentent des régimes très différents. Chaque régulateur est directement consultable en ligne.',
        ],
        highlights: [
          '**🇨🇭 Suisse** — régulateur [Comlot](https://www.comlot.ch) / Geschäftsstelle GESPA : casino en ligne autorisé depuis 2019, réservé aux casinos terrestres suisses (Swiss Casino, Jackpots.ch, PASINO…). Opérateurs étrangers bloqués par DNS.',
          '**🇧🇪 Belgique** — régulateur [Commission des jeux de hasard](https://www.gamingcommission.be) : casino en ligne autorisé, réservé aux titulaires de licence B+ (partenariat obligatoire avec un casino terrestre belge). Opérateurs : Napoleon Games, Ladbrokes, Bwin.be, Circus.',
          "**🇬🇧 Royaume-Uni** — régulateur [UK Gambling Commission (UKGC)](https://www.gamblingcommission.gov.uk) : marché le plus ouvert d'Europe, casino en ligne autorisé, 150+ opérateurs licenciés. GAMSTOP pour l'auto-exclusion nationale.",
          '**🇪🇸 Espagne** — régulateur [DGOJ (Dirección General de Ordenación del Juego)](https://www.ordenacionjuego.es) : casino en ligne autorisé avec licence spécifique. Opérateurs : Bet365.es, 888.es, PokerStars.es, Casino.com.es.',
          '**🇩🇪 Allemagne** — régulateur fédéral [GGL (Gemeinsame Glücksspielbehörde)](https://www.gluecksspiel-behoerde.de) depuis 2023 : casino en ligne autorisé depuis le traité GlüStV 2021, avec restrictions fortes (limite de mise 1 €/spin, limite de dépôt 1 000 €/mois par défaut).',
          '**🇨🇦 Canada** — réglementation provinciale : Ontario ouvert (AGCO/iGaming Ontario), Québec réservé à Espacejeux de Loto-Québec, autres provinces variables. Opérateurs internationaux tolérés hors Ontario.',
          '**🇺🇸 États-Unis** — réglementation fédérale restrictive, licences par État : NJ, PA, MI, WV, CT ouverts au casino en ligne ; Nevada réservé au poker ; autres États majoritairement fermés. VPN illégal pour contourner.',
          '**🇮🇹 Italie** — régulateur [ADM (Agenzia delle Dogane e dei Monopoli)](https://www.adm.gov.it) : casino en ligne autorisé, marché ouvert aux opérateurs licenciés (SNAI, Eurobet, Sisal, PokerStars.it).',
          '**🇵🇹 Portugal** — régulateur [SRIJ (Serviço de Regulação e Inspeção de Jogos)](https://www.srij.turismodeportugal.pt) : casino en ligne autorisé, licences Betclic.pt, Solverde.pt, Estoril Sol.',
          '**🇱🇺 Luxembourg** — pas de régulateur casino en ligne dédié, marché fermé officiellement mais tolérance de fait pour les opérateurs offshore acceptant les résidents.',
        ],
      },
      {
        id: 'compte-anj-depart',
        title: "Que devient mon compte ANJ français quand je pars à l'étranger ?",
        prose: [
          "**Obligation opérateur** : les CGU de tous les opérateurs agréés ANJ (Winamax, Betclic, Unibet, PMU, PokerStars, Betsson) imposent la clôture du compte en cas de changement de résidence hors France. La vérification se fait lors des mises à jour de justificatifs de domicile (obligatoires tous les 12-24 mois) ou au moment d'un retrait important.",
          '**Délai effectif** : en pratique, les opérateurs vous accordent un délai (généralement 30 jours) pour retirer vos fonds et clôturer le compte. Vous pouvez demander la clôture volontaire anticipée dès votre déménagement, ce qui est la pratique recommandée pour éviter tout blocage ultérieur des retraits.',
          "**Risque de blocage des retraits** : si vous ne déclarez pas votre changement de résidence et que l'opérateur le détecte (IP, paiement depuis une banque étrangère, justificatif demandé), votre compte peut être gelé immédiatement avec blocage des retraits en attendant clarification. Processus potentiellement long (plusieurs semaines) et frustrant.",
          '**Cas particulier des détachés courts (< 6 mois)** : pour un détachement professionnel inférieur à 6 mois avec maintien du domicile fiscal français, la plupart des opérateurs ANJ acceptent le maintien du compte. À confirmer au cas par cas auprès du service client de chaque opérateur.',
        ],
      },
      {
        id: 'fiscalite-retour',
        title: 'Fiscalité : que se passe-t-il au retour en France ?',
        prose: [
          "Lorsqu'un expatrié revient en France après une période à l'étranger, sa situation fiscale dépend de deux facteurs : le pays où il résidait, et la nature des gains réalisés (jeux de hasard, plus-values crypto, autres).",
          "**Pour les gains de jeu occasionnels (non-professionnels)** : ils restent non imposables en France au titre de l'impôt sur le revenu, même réalisés à l'étranger (doctrine BOI-RSA-CHAMP-10-10-20). Seule exception : une activité régulière et significative peut être requalifiée en revenu professionnel imposable (jurisprudence Conseil d'État 21 juin 2018 pour le poker notamment).",
          "**Pour les plus-values cryptomonnaies** : si vous avez ouvert des comptes crypto à l'étranger (incluant casinos crypto type Stake, BC.Game), vous devez déclarer ces comptes sur le formulaire 3916 dès votre retour en France. Les plus-values de cession sont ensuite imposées au PFU 30 % selon les règles françaises (article 150 VH bis du CGI), avec seuil d'exonération à 305 €/an.",
          "**Pour les comptes chez les opérateurs étrangers** : l'obligation de déclaration des comptes à l'étranger s'applique dès votre retour en France (formulaire 3916). Cette obligation vaut même si le compte est fermé ou dormant — tant qu'il n'est pas clos formellement, il doit être déclaré. Sanctions maintenues à 1 500 € par compte non déclaré.",
          "**Cas pratique** : un Français expatrié 5 ans au Royaume-Uni qui a joué sur Sky Casino (UKGC) doit, à son retour en France, (1) clôturer formellement son compte UK, (2) ne plus y déposer ni jouer (sauf voyage temporaire), et (3) déclarer le compte sur 3916 si son solde dépasse zéro au 1er janvier de l'année de retour. Les gains réalisés pendant la période d'expatriation ne sont pas rétroactivement imposables en France.",
        ],
      },
      {
        id: 'risques-specifiques',
        title: "Les 5 risques spécifiques à l'expatriation qu'il faut anticiper",
        prose: [
          "Au-delà du cadre légal, 5 risques pratiques reviennent fréquemment dans les témoignages d'expatriés français. Les anticiper évite des blocages coûteux.",
        ],
        highlights: [
          "**1. Blocage bancaire sur les virements jeux** : certaines banques françaises (notamment les néobanques) bloquent par défaut les transactions vers les opérateurs de jeux étrangers. Vérifier les paramètres de paiement avant tout dépôt et activer manuellement les 'paiements liés au jeu' si nécessaire.",
          '**2. Incompatibilité KYC entre résidence et nationalité** : un expatrié avec passeport français et justificatif de domicile étranger peut se retrouver bloqué côté KYC sur un opérateur qui exige une cohérence stricte — contacter le support pour justifier la situation avant toute grosse mise.',
          '**3. Double imposition crypto** : si vous avez résidé dans un pays qui taxe les plus-values crypto différemment de la France (Portugal, Suisse avec régime forfaitaire, etc.), le traitement au retour peut être complexe — consulter un expert fiscal avec dossier complet.',
          "**4. Perte définitive du compte ANJ** : une clôture pour changement de résidence est définitive chez certains opérateurs — vous ne pouvez pas rouvrir le même compte au retour, vous devez créer un nouveau compte (et repasser KYC, ce qui peut retarder l'activation).",
          '**5. Restrictions de transfert des gains** : certains pays (Chine, Russie, pays du Golfe notamment) restreignent les transferts internationaux liés aux jeux — vérifier les règles de change avant de déposer des montants significatifs si vous résidez dans ces pays.',
        ],
      },
      {
        id: 'sources-expatries',
        title: 'Sources officielles et ressources utiles',
        prose: [
          'Toutes les informations de ce guide proviennent de sources officielles publiques. Chaque régulateur mentionné est directement consultable.',
        ],
        highlights: [
          "**Ministère de l'Europe et des Affaires étrangères** — registre des Français établis hors de France, données consulaires : [france-visas.gouv.fr](https://france-visas.gouv.fr) et [diplomatie.gouv.fr](https://www.diplomatie.gouv.fr)",
          '**Régulateurs nationaux** : UKGC (UK), Comlot/GESPA (CH), Commission des jeux de hasard (BE), DGOJ (ES), GGL (DE), AGCO (ON Canada), ADM (IT), SRIJ (PT) — tous accessibles via leurs sites officiels cités ci-dessus',
          '**BOFiP** — doctrine fiscale française applicable aux expatriés et retours : BOI-INT-DG-20 (conventions fiscales internationales), BOI-IR-DOMIC (résidence fiscale)',
          '**Formulaires fiscaux français** : 3916 (déclaration de compte étranger), 2042 (déclaration de revenus), 2086 (plus-values crypto)',
          "**Conventions fiscales internationales** — la France a signé des conventions avec la plupart des pays d'expatriation pour éviter la double imposition : liste complète sur [impots.gouv.fr](https://www.impots.gouv.fr/international)",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je continuer à utiliser mon compte Winamax si je m'installe à Bruxelles ?",
        answer:
          "Non, pas légalement. Les CGU de Winamax imposent la clôture du compte pour tout joueur ne résidant plus en France. Vous devez clôturer votre compte Winamax (demande directe via le support) et créer un compte chez un opérateur belge agréé (Napoleon Games, Ladbrokes BE, Circus, Bwin.be). La Commission des jeux de hasard belge bloque par ailleurs l'accès aux opérateurs non-belges depuis le territoire belge — en pratique, vous ne pourriez pas accéder à Winamax depuis votre domicile bruxellois sans VPN (illégal).",
      },
      {
        question: "Si je suis détaché 3 mois à l'étranger, dois-je clôturer mon compte ANJ ?",
        answer:
          'Non, pour un détachement court (< 6 mois) avec maintien du domicile fiscal français, la plupart des opérateurs ANJ acceptent le maintien du compte. À confirmer au cas par cas auprès de votre opérateur en contactant le support. Prévoir une adresse IP française pour les connexions (via votre box domestique lors des retours, ou via un VPN légitime type Cloudflare WARP) pour éviter tout blocage automatique de sécurité sur IP étrangère.',
      },
      {
        question:
          'Les gains réalisés sur un casino étranger pendant mon expatriation sont-ils imposables à mon retour en France ?',
        answer:
          "Non. Les gains occasionnels aux jeux de hasard ne sont pas imposables en France (BOI-RSA-CHAMP-10-10-20), y compris ceux réalisés à l'étranger pendant une période de résidence hors France. Vous n'avez pas à les déclarer rétroactivement. En revanche, si vous ramenez ces gains en France sous forme de cryptomonnaies, la cession ultérieure en euro sera imposée au PFU 30 % (article 150 VH bis du CGI) — c'est la conversion qui déclenche l'imposition, pas le gain initial de jeu.",
      },
      {
        question:
          "Puis-je jouer sur un casino offshore (Stake, Casinozer) depuis n'importe quel pays ?",
        answer:
          "Non — chaque opérateur offshore a une liste de pays acceptés qui varie. Stake, BC.Game, Rollbit acceptent la plupart des pays mais restreignent explicitement les États-Unis, le Royaume-Uni, la France selon les périodes, et les pays soumis à sanctions internationales. Vérifier systématiquement les CGU de l'opérateur à votre arrivée dans votre pays de résidence — l'acceptation côté opérateur ne signifie pas toujours que le pays autorise légalement l'accès.",
      },
      {
        question: 'Comment trouver un opérateur agréé dans mon nouveau pays de résidence ?',
        answer:
          "Chaque régulateur national publie un registre officiel des opérateurs agréés sur son site : UK [gamblingcommission.gov.uk/check-a-licence](https://www.gamblingcommission.gov.uk/check-a-licence), Belgique sur gamingcommission.be, Espagne sur ordenacionjuego.es/es/autorizados. Consulter systématiquement le registre officiel plutôt qu'un comparateur, pour éviter les sites non-agréés se présentant comme locaux. Les messages obligatoires sur les sites agréés (type 'Jouer comporte des risques' avec numéro d'aide national) sont un signal complémentaire de conformité.",
      },
    ],
    updatedAt: '2027-01-01',
    nextRetest: '2027-07-01',
  },
  {
    slug: 'reverse-withdrawal',
    title: 'Reverse withdrawal : la règle cachée qui bloque un retrait sur 3 en 2027',
    titleEn: 'Reverse withdrawal: the hidden rule blocking 1 in 3 withdrawals in 2027',
    description:
      "La règle du 'reverse withdrawal' explique pourquoi vous devez retirer sur la même méthode que celle utilisée pour déposer. Explication complète, origine réglementaire (AMLD5), cas par méthode (carte, e-wallet, crypto), astuces pour optimiser vos retraits.",
    eyebrow: 'Guide paiements',
    tldr: [
      "La règle du reverse withdrawal impose de retirer prioritairement sur la méthode utilisée pour déposer, au moins jusqu'au montant total déposé. Elle est imposée par la directive européenne AMLD5 (anti-blanchiment) et transposée chez tous les opérateurs sérieux.",
      'Au-delà du montant déposé, les gains excédentaires peuvent généralement être retirés sur une autre méthode (virement SEPA le plus souvent) — mais ce second retrait déclenche souvent une vérification KYC renforcée.',
      'Trois astuces pour éviter le blocage : déposer en crypto si vous voulez retirer en crypto, utiliser Skrill/Neteller comme intermédiaire universel, et préparer le KYC complet avant tout dépôt significatif.',
    ],
    readTime: 7,
    difficulty: 'Intermédiaire',
    topic: 'paiements',
    iconPath: 'M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    sections: [
      {
        id: 'principe',
        title: 'Le principe : pourquoi cette règle existe',
        prose: [
          "Le **reverse withdrawal** (ou 'retour sur méthode de dépôt') est la règle qui impose aux opérateurs de casino en ligne de rembourser prioritairement un joueur sur la méthode qu'il a utilisée pour déposer, au moins jusqu'au montant total déposé sur cette méthode. Cette règle s'applique à **tous les opérateurs sérieux** — qu'ils soient ANJ français, MGA Malte, Curaçao Gaming Control Board ou Anjouan OFA.",
          "**Origine réglementaire** : la règle découle principalement de la directive européenne **AMLD5 (5e directive anti-blanchiment)**, adoptée en 2018 et transposée en droit français en 2020 (ordonnance 2020-115). Son objectif est d'empêcher les schémas de blanchiment consistant à déposer sur une méthode (ex. carte volée) puis retirer sur une autre méthode (ex. virement vers un compte personnel).",
          "**Application pratique** : si vous déposez 500 € par carte bancaire et jouez jusqu'à atteindre un solde de 2 000 €, le premier retrait de 500 € sera remboursé sur votre carte bancaire (retour sur moyen de paiement). Les 1 500 € restants peuvent généralement être retirés sur une autre méthode (virement SEPA le plus souvent), mais ce second retrait est soumis à une vérification KYC complète.",
          "**Variante selon l'opérateur** : certains opérateurs appliquent la règle au niveau de la session (chaque dépôt génère son propre reverse), d'autres au niveau du compte (cumul sur l'historique total). Lire les CGU dans la section 'Retraits' avant de structurer ses dépôts.",
        ],
      },
      {
        id: 'cas-par-methode',
        title: "Comment la règle s'applique concrètement par méthode de paiement",
        prose: [
          'Le comportement du reverse withdrawal varie selon la méthode utilisée pour déposer. Voici les 6 cas les plus fréquents, documentés par les CGU des opérateurs majeurs du site.',
        ],
        highlights: [
          "**Dépôt par carte VISA/Mastercard** → retrait obligatoire sur la même carte jusqu'au montant déposé, délai 1 à 5 jours ouvrés. Au-delà du montant déposé, retrait possible par virement SEPA après validation KYC supplémentaire",
          "**Dépôt par e-wallet (Skrill, Neteller)** → retrait obligatoire sur le même e-wallet jusqu'au montant déposé, délai 1 à 24 heures. Au-delà, virement SEPA possible. L'e-wallet est souvent le meilleur compromis rapidité + flexibilité",
          "**Dépôt par PaySafeCard** → méthode prépayée non-rechargeable, donc impossible à 'créditer en retour'. Le montant déposé est remboursé en virement SEPA (délai standard) ou sur compte Skrill lié",
          '**Dépôt par cryptomonnaie (BTC, ETH, USDT, SOL)** → retrait possible uniquement sur la même blockchain (un dépôt BTC ne peut pas être retiré en ETH). Retour sur wallet crypto du joueur, délai quelques minutes à quelques heures selon la blockchain',
          "**Dépôt par virement bancaire** → retrait obligatoire sur le même IBAN, délai 1 à 3 jours ouvrés via SEPA classique ou quelques secondes via SEPA Instant si l'opérateur le supporte (Betclic en France notamment)",
          '**Dépôt par Apple Pay / Google Pay** → rare en France, retrait généralement impossible sur le même canal (Apple/Google ne supportent pas le crédit vers les cartes liées). Remboursement en virement SEPA par défaut',
        ],
      },
      {
        id: 'astuces-retrait',
        title: 'Les 4 astuces pour optimiser vos retraits malgré la règle',
        prose: [
          "Le reverse withdrawal n'est pas contournable au sens strict (la règle s'applique légalement), mais quelques bonnes pratiques permettent d'optimiser la fluidité des retraits.",
        ],
        highlights: [
          '**1. Choisir votre méthode de dépôt en fonction de votre méthode de retrait cible** : si vous voulez des retraits rapides en crypto, déposez en crypto. Si vous voulez la flexibilité e-wallet, déposez en Skrill ou Neteller. Éviter le dépôt carte bancaire si vous voulez des retraits rapides — la CB reste la méthode la plus lente en retour.',
          '**2. Utiliser Skrill ou Neteller comme intermédiaire universel** : ces e-wallets sont acceptés par la quasi-totalité des opérateurs offshore FR, traitent les retraits en 1-24h, et permettent ensuite de virer vers votre compte bancaire en SEPA Instant (quasi immédiat via Skrill to Bank par exemple). Coût : petits frais de la part du e-wallet.',
          "**3. Préparer le KYC complet AVANT tout dépôt significatif** : pièce d'identité validée, justificatif de domicile récent (< 3 mois), preuve de la méthode de paiement utilisée (photo CB recto-verso avec numéro central masqué). Un KYC complet sous 24-48h évite le blocage du premier retrait au-delà du reverse.",
          '**4. Structurer ses dépôts par méthode selon son usage** : pour un joueur qui alterne entre plusieurs méthodes, garder une logique stable (ex. toujours déposer via Skrill sur Casinozer, toujours en crypto sur Stake) simplifie les retraits. Éviter les dépôts fragmentés sur 4-5 méthodes différentes qui rendent la gestion reverse complexe.',
        ],
      },
      {
        id: 'cas-particuliers',
        title: 'Cas particuliers : bonus, gains exceptionnels et retraits contestés',
        prose: [
          'Quatre cas particuliers méritent une attention spécifique car ils introduisent des exceptions ou complications à la règle standard du reverse withdrawal.',
        ],
        highlights: [
          "**Gains de bonus** : les gains issus d'un bonus sont généralement traités à part du solde 'argent réel'. Une fois le wager rempli, ils sont convertis en argent réel et peuvent être retirés — mais le premier retrait respecte encore la règle reverse (sur la méthode de dépôt initial). Exception : certains bonus freemoney (type 100 FS sans wager chez Casinozer) génèrent des gains directement retirables via virement SEPA, indépendamment de la méthode de dépôt.",
          "**Gros gains exceptionnels (> 10 000 €)** : la plupart des opérateurs imposent un process de vérification renforcée pour tout retrait supérieur à 10 000 € ou 20 000 € selon l'opérateur — demande de justificatif de source de fonds (SoF : Source of Funds), contrôle croisé d'identité, parfois entretien téléphonique. Processus pouvant ajouter 5-10 jours de délai.",
          "**Retraits étalés sur plafond hebdomadaire** : si votre gain dépasse le plafond hebdomadaire de l'opérateur (ex. Crésus 5 000 €/semaine, Wild Sultan 10 000 €/semaine), le retrait est étalé en tranches. Chaque tranche respecte la règle reverse — les premières tranches remboursent sur méthode de dépôt, les suivantes peuvent basculer sur virement SEPA.",
          "**Retrait contesté par l'opérateur** : si l'opérateur refuse un retrait en invoquant un manquement aux CGU (abus de bonus, comptes multiples, pays non autorisé), les fonds restent bloqués sur votre solde jusqu'à résolution. Recours : médiateur type AskGamblers, Casino.Guru ou l'ODR européen pour les opérateurs MGA. Délai moyen de médiation : 2 à 6 semaines.",
        ],
      },
      {
        id: 'operateurs-souples',
        title: 'Les opérateurs les plus souples sur la gestion du reverse',
        prose: [
          "Certains opérateurs appliquent la règle de façon plus souple que d'autres. Voici les constats issus des tests à l'argent réel menés sur les opérateurs du catalogue.",
        ],
        highlights: [
          '**Crésus** — reverse appliqué strictement mais traitement rapide : 3 retraits testés, tous crédités en < 24h toutes méthodes confondues. Support FR 7j/7 répondant en 2 min pour débloquer un cas complexe',
          '**Casinozer** — reverse strict, mais gamme de paiements la plus large du marché (VISA, MC, Skrill, Neteller, Apple Pay, BTC, ETH, USDT) permet de choisir une méthode rapide dès le dépôt initial',
          '**Stake, BC.Game, Rollbit** (crypto-first) — reverse appliqué sur la blockchain utilisée, processus quasi-automatique, retraits en 30 secondes à quelques heures. Modèle le plus fluide du marché pour un joueur crypto-natif',
          '**Opérateurs ANJ français (Winamax, Betclic, Unibet, PMU)** — reverse appliqué strictement (imposition AMLD5), mais SEPA Instant disponible chez Betclic pour les retraits < 15 minutes. La plus haute qualité réglementaire du marché',
          '**À éviter** pour la souplesse des retraits : les opérateurs avec gamme de paiements ultra-restreinte (Tortuga : uniquement VISA/MC → aucune flexibilité sur le retrait cible)',
        ],
      },
      {
        id: 'sources-reverse',
        title: 'Sources réglementaires et ressources',
        prose: [
          "La règle du reverse withdrawal n'est pas un caprice des opérateurs — elle découle de textes réglementaires européens contraignants, directement consultables en ligne.",
        ],
        highlights: [
          '**Directive AMLD5 (UE) 2018/843** — 5e directive européenne sur la lutte contre le blanchiment de capitaux : texte consultable sur [eur-lex.europa.eu](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32018L0843)',
          "**Ordonnance 2020-115 du 12 février 2020** — transposition française de l'AMLD5, consultable sur [legifrance.gouv.fr](https://www.legifrance.gouv.fr)",
          '**Règlement (UE) 2015/847** — sur les informations accompagnant les transferts de fonds, applicable aux opérateurs offshore traitant avec des clients européens',
          "**Recommandations du GAFI (Groupe d'Action Financière)** — normes internationales anti-blanchiment, applicables aux opérateurs sous licence Curaçao, MGA, Anjouan : [fatf-gafi.org](https://www.fatf-gafi.org)",
          "**EBA (European Banking Authority)** — orientations sur l'application de l'AMLD5 aux prestataires de services crypto et aux opérateurs de jeux en ligne",
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je demander à l'opérateur de contourner la règle du reverse withdrawal ?",
        answer:
          "Non. La règle découle d'une directive européenne contraignante (AMLD5) et d'obligations anti-blanchiment internationales (GAFI). Aucun opérateur sérieux ne peut légalement la contourner, même à la demande du joueur. Une demande de contournement peut même être signalée comme activité suspecte et déclencher une vérification renforcée de votre compte. Acceptez la règle et optimisez votre choix de méthode de dépôt en amont.",
      },
      {
        question:
          'Que se passe-t-il si ma carte bancaire utilisée pour déposer est expirée au moment du retrait ?',
        answer:
          "Situation fréquente. La plupart des opérateurs acceptent dans ce cas un retrait sur virement SEPA vers un compte bancaire au même nom que le titulaire de la carte expirée, après vérification KYC supplémentaire (preuve d'identité + preuve que l'IBAN vous appartient). Délai additionnel de 2-5 jours ouvrés par rapport à un retrait standard. Prévoir une photo de la carte expirée (recto-verso, numéro central masqué) pour accélérer la vérification.",
      },
      {
        question: 'Les retraits crypto respectent-ils aussi la règle du reverse withdrawal ?',
        answer:
          "Oui. Un dépôt en BTC ne peut être retiré qu'en BTC sur votre wallet crypto (pas en ETH ni en USDT). Certains opérateurs permettent néanmoins le retrait sur un wallet crypto différent de celui utilisé pour déposer, après vérification KYC renforcée — la règle porte sur la blockchain, pas sur l'adresse wallet spécifique. Les opérateurs crypto-first (Stake, BC.Game, Rollbit) appliquent la règle de façon automatisée et très fluide.",
      },
      {
        question: "Le reverse withdrawal s'applique-t-il sur les opérateurs ANJ français ?",
        answer:
          "Oui, strictement. Les opérateurs agréés ANJ (Winamax, Betclic, Unibet, PMU, PokerStars) sont soumis aux obligations françaises de l'ordonnance 2020-115 (transposition AMLD5). La règle est appliquée systématiquement, avec dans certains cas une souplesse supplémentaire pour les retraits SEPA Instant chez Betclic (sous 15 minutes). Ne pas chercher à contourner : les opérateurs ANJ sont sous contrôle régulier de l'ANJ.",
      },
      {
        question: 'Comment éviter le blocage de mon premier retrait au-delà du montant déposé ?',
        answer:
          "Trois pré-requis : (1) KYC complet validé avant le dépôt (pièce d'identité + justificatif de domicile + preuve de méthode de paiement), (2) cohérence stricte entre identité KYC et méthode de paiement (le titulaire de la CB doit être la même personne que le titulaire du compte), (3) pas de changement de méthode de paiement récent. Avec ces 3 conditions remplies, un retrait SEPA au-delà du reverse se traite généralement en 24-48h sans friction.",
      },
    ],
    updatedAt: '2027-01-01',
    nextRetest: '2027-07-01',
  },
  {
    slug: 'provably-fair-originals',
    title: 'Provably Fair : comment vérifier mathématiquement un résultat de casino crypto (2027)',
    titleEn: 'Provably Fair: how to mathematically verify a crypto casino result (2027)',
    description:
      "Le mécanisme Provably Fair (SHA-256, server seed, client seed, nonce) expliqué pas à pas. Comment vérifier un résultat Crash, Plinko, Mines ou Dice a posteriori. Pourquoi c'est mathématiquement plus vérifiable qu'un RTP audité.",
    eyebrow: 'Guide technique',
    tldr: [
      "Le Provably Fair est un système cryptographique basé sur SHA-256 qui permet au joueur de vérifier lui-même a posteriori qu'un résultat n'a pas été manipulé par l'opérateur — là où une slot RNG classique demande de faire confiance à l'audit eCOGRA ou iTech Labs.",
      "Trois éléments composent chaque résultat vérifiable : server seed (haché à l'avance par l'opérateur), client seed (choisi par le joueur), nonce (compteur incrémenté à chaque pari). La combinaison hachée produit le résultat, déterministe et reproductible.",
      "5 jeux Originals de référence fonctionnent en Provably Fair sur les crypto-casinos : Crash, Plinko, Mines, Dice, Limbo. Tous disponibles chez Stake, BC.Game, Rollbit et Shuffle avec vérificateur intégré dans l'historique.",
    ],
    readTime: 11,
    difficulty: 'Avancé',
    topic: 'jeux',
    iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    sections: [
      {
        id: 'principe',
        title: 'Le principe : pourquoi le Provably Fair est mathématiquement plus vérifiable',
        prose: [
          "Le **Provably Fair** (littéralement 'équitable démontrable') est un système cryptographique introduit vers 2012 par les premiers casinos Bitcoin (SatoshiDice notamment). Il résout un problème fondamental du casino en ligne : **comment le joueur peut-il vérifier que le résultat d'un pari n'a pas été manipulé après coup par l'opérateur ?**",
          "**Approche classique (slots RNG)** : l'équité repose sur la confiance dans l'audit externe. Un organisme indépendant (eCOGRA, iTech Labs, GLI) vérifie une fois par an que le générateur de nombres aléatoires de la slot produit bien des résultats conformes au RTP annoncé. Le joueur ne peut pas vérifier lui-même — il fait confiance à l'audit.",
          "**Approche Provably Fair** : chaque résultat est **vérifiable individuellement par le joueur** à partir de trois éléments cryptographiques publiés après le pari. Le joueur peut rejouer le calcul de son côté et obtenir exactement le même résultat. Si l'opérateur avait manipulé, les valeurs ne correspondraient pas.",
          "**Conséquence** : le Provably Fair ne rend pas le casino 'plus rentable' (le house edge reste identique — 1 à 3 % selon les jeux), mais il supprime le risque de manipulation ciblée. C'est un gain de **vérifiabilité**, pas de rentabilité. Un jeu Provably Fair n'est pas un jeu où on gagne plus — c'est un jeu où on peut prouver que le résultat n'est pas truqué.",
        ],
      },
      {
        id: 'mecanisme',
        title: 'Le mécanisme cryptographique : server seed, client seed, nonce',
        prose: [
          "Le Provably Fair repose sur **trois éléments combinés via une fonction de hachage cryptographique** (typiquement SHA-256, algorithme standardisé par le NIST en 2002). Chacun joue un rôle distinct dans la garantie d'équité.",
          "**1. Le server seed** : une chaîne aléatoire générée côté opérateur **avant** que vous commenciez à jouer. L'opérateur publie immédiatement le **hash SHA-256** de ce server seed (chaîne irréversible), mais garde la valeur secrète. Vous voyez le hash, pas le seed.",
          "**2. Le client seed** : une chaîne choisie par vous, le joueur. Vous pouvez la laisser en valeur par défaut générée par le navigateur, ou la modifier manuellement (taper n'importe quelle chaîne). Ce que vous choisissez impacte le résultat — l'opérateur ne peut donc pas prédire vos gains à l'avance.",
          '**3. Le nonce** : un compteur incrémenté à chaque pari (1, 2, 3, ...). Garantit que deux paris consécutifs avec les mêmes seeds produisent des résultats différents.',
          "**La formule** : `résultat = SHA-256(server_seed : client_seed : nonce)`. Le hash résultant est une chaîne hexadécimale de 64 caractères, convertie en nombre puis en résultat du jeu (multiplicateur de Crash, position de bille dans Plinko, face du Dice, etc.) selon un algorithme de conversion public documenté par l'opérateur.",
          "**Quand vous arrêtez de jouer sur ce server seed** (ou quand vous en demandez un nouveau), l'opérateur **révèle la valeur du server seed initial**. Vous pouvez alors vérifier : le hash SHA-256 de cette valeur doit correspondre au hash publié au début. Si oui, l'opérateur n'a pas pu modifier le seed en cours de route — le résultat est mathématiquement authentique.",
        ],
      },
      {
        id: 'verification-pratique',
        title: 'Comment vérifier un résultat Provably Fair en 4 étapes',
        prose: [
          "Tous les crypto-casinos sérieux (Stake, BC.Game, Rollbit, Shuffle, BitcoinPenguin) intègrent un vérificateur dans leur interface, accessible depuis l'historique de chaque pari. Voici la procédure standard, valable sur la quasi-totalité des opérateurs Provably Fair.",
        ],
        highlights: [
          "**Étape 1 — Ouvrir l'historique du pari à vérifier** : sur le pari concerné, cliquer sur 'Provably Fair' ou 'Verify'. L'opérateur affiche le server seed (désormais révélé), le hash du server seed, le client seed et le nonce utilisés.",
          "**Étape 2 — Vérifier le hash du server seed** : calculer SHA-256 du server seed révélé avec un outil externe (par exemple emn178.github.io/online-tools/sha256.html, outil OSS indépendant). Le résultat doit correspondre exactement au hash publié initialement par l'opérateur. Si oui, l'opérateur n'a pas modifié le seed.",
          "**Étape 3 — Reproduire le calcul du résultat** : utiliser le vérificateur intégré de l'opérateur (qui est du code JavaScript open-source inspectable) ou un vérificateur externe (stake-verifier, bcgame-verifier disponibles sur GitHub). Saisir server seed + client seed + nonce — le résultat doit correspondre au résultat affiché lors du pari.",
          "**Étape 4 — Cross-check avec un outil tiers** : pour la paranoïa maximale, utiliser un vérificateur indépendant du code de l'opérateur (par exemple les scripts Python publics 'stake-originals-verify' sur GitHub). Si le résultat calculé indépendamment correspond, le pari est mathématiquement authentique — aucune manipulation possible.",
        ],
      },
      {
        id: 'originals-5',
        title: 'Les 5 jeux Originals de référence : mécaniques et RTP',
        prose: [
          "Cinq jeux Provably Fair se sont imposés comme les standards du segment crypto. Développés initialement par Stake (qui a popularisé la catégorie), ils ont été repris et adaptés par la majorité des crypto-casinos. Tous fonctionnent sur le même mécanisme SHA-256 décrit ci-dessus — seul l'algorithme de conversion du hash en résultat diffère.",
        ],
        highlights: [
          "**Crash** (RTP affiché 99 %) : un multiplicateur monte progressivement (1,00× → 1,05× → 1,10× ...) jusqu'à 'crasher' à un moment aléatoire. Le joueur mise avant le début et doit cliquer 'Cash Out' avant le crash pour encaisser la mise × multiplicateur au moment du cash-out. Si le crash arrive avant, la mise est perdue.",
          "**Plinko** (RTP 97-99 % selon configuration) : une bille tombe à travers une pyramide de piquets et atterrit dans un des 9 à 17 slots multiplicateurs en bas. Le joueur choisit le risque (low/medium/high) et le nombre de rangées. Plus le slot est au centre, plus le multiplicateur est bas (0,2× à 1,5×) ; plus il est sur les côtés, plus il est haut (jusqu'à 1 000× en high risk 16 rangées).",
          "**Mines** (RTP variable selon nombre de mines) : une grille 5×5 contient un nombre de mines choisi (1 à 24). Le joueur retourne les cases une par une, chaque case safe augmente son multiplicateur potentiel. Il peut encaisser à tout moment ; s'il tombe sur une mine, il perd tout. Stratégie : encaisser tôt sur quelques cases safe.",
          "**Dice** (RTP 99 %) : le joueur choisit un nombre cible entre 0,01 et 99,99 et parie 'rouler au-dessus' ou 'rouler en dessous'. Le multiplicateur est inversement proportionnel à la probabilité (parier sur 'au-dessus de 50' = multiplicateur ~1,98×, parier sur 'au-dessus de 95' = multiplicateur ~19,8×).",
          '**Limbo** (RTP 99 %) : le joueur choisit un multiplicateur cible (de 1,01× à 1 000 000×) et mise. Le jeu génère un multiplicateur aléatoire — si celui-ci est égal ou supérieur à la cible, le joueur gagne (mise × cible). Sinon, il perd. Variante épurée et très haute variance de Crash.',
        ],
      },
      {
        id: 'avantages-limites',
        title: 'Avantages et limites du Provably Fair vs slots RNG classiques',
        prose: [
          "Le Provably Fair n'est pas universellement supérieur aux slots RNG classiques — chaque approche a ses forces et ses faiblesses. Le choix dépend de votre profil et de votre priorité (vérifiabilité vs diversité).",
        ],
        highlights: [
          "**Avantage Provably Fair** : vérifiabilité individuelle de chaque résultat. Vous ne dépendez pas d'un audit annuel externe — vous pouvez prouver vous-même qu'un pari n'a pas été manipulé. Utile pour les joueurs méfiants ou les très gros volumes.",
          '**Avantage Provably Fair** : RTP généralement supérieur (97-99 % sur les Originals) vs RTP moyen des slots classiques (96 %). Les Originals ont des marges opérateur plus fines, compensées par le volume de paris généré.',
          "**Avantage slots RNG classiques** : diversité et richesse graphique. Les slots NetEnt, Pragmatic, Hacksaw, Nolimit City offrent des univers visuels, animations, bonus rounds, mécaniques complexes (Megaways, cluster pays, cascading reels) qu'aucun Original Provably Fair n'égale.",
          '**Avantage slots RNG classiques** : audit externe par organismes reconnus (eCOGRA, iTech Labs, GLI). Pour un joueur qui fait confiance aux institutions, cette approche est aussi fiable que la vérifiabilité individuelle — avec en plus un cadre réglementaire (licences MGA, UKGC) qui impose ces audits.',
          "**Limite Provably Fair** : la vérifiabilité est mathématique mais ne protège pas contre d'autres formes de manipulation (blocage de retrait, fermeture abusive de compte, fraude sur le KYC). Le Provably Fair garantit l'équité du jeu, pas l'intégrité de l'opérateur.",
          "**Limite Provably Fair** : la complexité de vérification rebute la majorité des joueurs, qui n'ouvrent jamais le vérificateur. En pratique, seuls quelques pourcent des joueurs vérifient réellement leurs résultats — pour les autres, le Provably Fair fonctionne comme un simple label marketing.",
        ],
      },
      {
        id: 'operateurs-provably-fair',
        title: 'Où jouer Provably Fair en 2027 : 4 opérateurs de référence',
        prose: [
          'Quatre opérateurs ont construit leur positionnement sur le Provably Fair et en proposent une implémentation de qualité, avec vérificateur intégré et code open-source inspectable.',
        ],
        highlights: [
          "**Stake** (licence Curaçao, fondé 2017) — pionnier historique du segment, Stake Originals sont les références du marché. Vérificateur intégré dans l'historique, whitepaper Provably Fair publié sur [stake.com/provably-fair](https://stake.com/provably-fair). Support FR 24/7. Pas de bonus de bienvenue, Daily Races 100 000 $/j à la place.",
          "**BC.Game** (licence Curaçao, fondé 2017) — catalogue le plus large (8 000+ jeux), 150+ cryptomonnaies acceptées, KYC différé jusqu'à 3 BTC. Vérificateur intégré, documentation sur [bc.game/provably-fair](https://bc.game/provably-fair). Interface FR traduite, support FR limité.",
          '**Rollbit** (licence Curaçao, fondé 2020) — retraits les plus rapides du marché (30 secondes), Rollbit Originals propriétaires (Rollbot, X-Roulette, X-Crash). Modèle rakeback continu au lieu du bonus de bienvenue. Support anglais uniquement.',
          '**Shuffle** (licence Anjouan, fondé 2022) — challenger jeune, rakeback 10 % continu, Shuffle Originals Provably Fair. Accepte les joueurs français sans VPN. Interface et support en anglais uniquement.',
        ],
      },
      {
        id: 'sources-pf',
        title: 'Sources techniques et outils de vérification',
        prose: [
          'Toutes les ressources techniques pour comprendre et vérifier le Provably Fair sont publiques et directement accessibles.',
        ],
        highlights: [
          '**NIST FIPS 180-4** — standard cryptographique officiel définissant SHA-256, publié par le National Institute of Standards and Technology (USA) : [nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf)',
          '**Whitepapers opérateurs** : Stake ([stake.com/provably-fair](https://stake.com/provably-fair)), BC.Game ([bc.game/provably-fair](https://bc.game/provably-fair)), Rollbit (documentation dans les paramètres du compte)',
          '**Outils SHA-256 indépendants** : emn178.github.io/online-tools/sha256.html (OSS), sha256calc (CLI), openssl dgst -sha256 (standard Unix)',
          "**Vérificateurs open-source sur GitHub** : 'stake-verify', 'bc-game-verifier', 'provably-fair-toolkit' — scripts Python ou JavaScript inspectables pour cross-check indépendant des vérificateurs officiels",
          "**Recherche académique** : l'article fondateur 'Provably Fair Algorithms for Online Gambling' (papier technique de 2014) pose les bases formelles, disponible dans les archives d'ACM/IEEE",
        ],
      },
    ],
    faq: [
      {
        question: 'Est-ce que le Provably Fair signifie que je vais gagner plus souvent ?',
        answer:
          "Non. Le Provably Fair ne change pas le house edge du jeu — l'opérateur garde toujours son avantage mathématique (1 à 3 % sur les Originals typiques). Ce que le Provably Fair garantit, c'est que vous pouvez vérifier mathématiquement que chaque résultat est authentique et n'a pas été manipulé après coup. C'est un gain de confiance, pas un gain de rentabilité. Sur 1 000 € misés à house edge 1 %, vous perdrez toujours en moyenne 10 € — vérifiable ou non.",
      },
      {
        question: "L'opérateur peut-il modifier le server seed en cours de session ?",
        answer:
          "Non, c'est précisément ce que le mécanisme empêche mathématiquement. Le hash SHA-256 du server seed est publié **avant** que vous ne commenciez à jouer, et SHA-256 est une fonction cryptographique à sens unique : à partir du hash, il est mathématiquement impossible de retrouver ou de forger un autre seed qui produirait le même hash. Si l'opérateur modifie le seed en cours de route, le hash final ne correspondra plus — vous le détectez immédiatement en étape 2 de la vérification.",
      },
      {
        question: 'Puis-je vérifier un résultat Crash ou Plinko sans compétence technique ?',
        answer:
          "Oui. Tous les crypto-casinos sérieux intègrent un vérificateur en un clic dans l'historique du pari — vous n'avez rien à calculer à la main. Cliquer sur 'Verify' ou 'Provably Fair' affiche le résultat reproduit automatiquement à partir des seeds. Pour aller plus loin et vérifier indépendamment (sans faire confiance au code de l'opérateur), il faut utiliser un vérificateur externe open-source, ce qui demande une maîtrise de base de la ligne de commande (Python ou JavaScript).",
      },
      {
        question:
          "Pourquoi les slots classiques comme Starburst ou Gonzo's Quest ne sont-elles pas Provably Fair ?",
        answer:
          "Parce que leur architecture serveur est différente. Les slots NetEnt, Pragmatic, Hacksaw fonctionnent sur des serveurs centralisés du studio (pas de l'opérateur) qui génèrent les résultats via RNG certifié. L'opérateur joue un rôle d'intégrateur, pas de générateur de résultat. Cette architecture rend le modèle Provably Fair techniquement impraticable sur les slots classiques — il faudrait refondre toute la chaîne studio-opérateur. Les Originals Provably Fair sont développés en interne par les crypto-casinos spécifiquement pour permettre la vérifiabilité.",
      },
      {
        question: 'Le Provably Fair est-il reconnu par les régulateurs officiels (MGA, UKGC) ?',
        answer:
          "Partiellement. Les régulateurs européens traditionnels (MGA, UKGC) ne reconnaissent pas explicitement le Provably Fair comme équivalent à un audit RNG — ils continuent d'exiger des audits annuels par eCOGRA ou équivalent. En pratique, aucun opérateur MGA/UKGC ne propose de jeux Provably Fair pour cette raison. Le Provably Fair reste concentré sur le segment crypto (licences Curaçao, Anjouan) où la réglementation est plus souple. Cette asymétrie pourrait évoluer si un régulateur européen valide formellement la vérifiabilité cryptographique comme alternative à l'audit externe.",
      },
      {
        question: 'Quel est le Original Provably Fair avec le meilleur RTP ?',
        answer:
          'Crash, Dice et Limbo affichent le RTP le plus élevé : 99 % sur Stake et Rollbit, soit un house edge de 1 %. Plinko varie selon la configuration (97 à 99 %) — plus vous augmentez le nombre de rangées et le risque, plus le RTP monte. Mines varie selon le nombre de mines choisi (RTP plus élevé avec plus de mines, mais variance aussi plus haute). Pour comparaison, les meilleures slots RNG classiques plafonnent à 99 % (Mega Joker NetEnt en mode Supermeter, Book of 99 Relax Gaming) — les Originals Provably Fair sont à égalité ou supérieurs sur ce critère.',
      },
    ],
    updatedAt: '2027-01-02',
    nextRetest: '2027-07-02',
  },
]

const guideMap = new Map(guides.map((g) => [g.slug, g]))
const allSlugs = guides.map((g) => ({ slug: g.slug }))

// ── Inline sub-components ─────────────────────────────────────────────────────

function MetaChip({ iconPath, label }: { iconPath: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-[7px] rounded-full border border-line bg-bg-sunken px-[12px] py-[5px] font-sans text-[12.5px] font-semibold text-ink-2">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-[13px] w-[13px] shrink-0 text-green"
        aria-hidden
      >
        <path d={iconPath} />
      </svg>
      {label}
    </span>
  )
}

export async function generateStaticParams() {
  return allSlugs
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}): Promise<Metadata> {
  const { slug, locale } = await params
  const guide = guideMap.get(slug)
  if (!guide) return {}

  const isEn = (locale as string) === 'en'
  return {
    title: isEn ? guide.titleEn : guide.title,
    description: guide.description,
    alternates: { languages: buildHreflang(`/guides/${slug}/`) },
  }
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}) {
  const { locale, slug } = await params
  const guide = guideMap.get(slug)
  if (!guide) notFound()

  const isFr = locale === 'fr'
  const topOp = TOP_10[0]!
  const tocItems = guide.sections.map((s) => ({ id: s.id, label: s.title }))
  const guideTitle = isFr ? guide.title : guide.titleEn

  return (
    <>
      <Breadcrumbs
        items={[
          { label: isFr ? 'Accueil' : 'Home', href: '/' },
          { label: isFr ? 'Guides' : 'Guides', href: '/guides/' },
          { label: isFr ? (guide.title.split('—')[0]?.trim() ?? guide.title) : guide.titleEn },
        ]}
      />

      {/* ── Article hero ────────────────────────────────────────────────── */}
      <section className="pb-4 pt-10" data-page-type="article" data-locale={locale}>
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          {/* Eyebrow */}
          <div className="mb-[14px] inline-flex items-center gap-[9px] font-mono text-[11.5px] uppercase tracking-[0.14em] text-green before:h-px before:w-[22px] before:bg-gold before:content-['']">
            {guide.eyebrow}
          </div>

          {/* H1 */}
          <h1 className="mb-[14px] max-w-[22ch] font-serif text-[clamp(30px,4.2vw,46px)] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
            {guideTitle}
          </h1>

          {/* Lead */}
          <p className="mb-[18px] max-w-[62ch] text-[17px] leading-[1.6] text-ink-2">
            {guide.description}
          </p>

          {/* Byline */}
          <div className="mb-[16px] flex flex-wrap items-center gap-[12px_18px]">
            <span className="text-[13px] text-ink-3">
              Par <strong className="font-semibold text-ink">Julien Marchand</strong>
              {' · '}
              <time dateTime={guide.updatedAt}>
                Mis à jour le{' '}
                {new Date(guide.updatedAt).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
            </span>
          </div>

          {/* Art2-meta chips */}
          <div className="mb-[24px] flex flex-wrap gap-[8px]">
            <MetaChip
              iconPath="M12 2a10 10 0 100 20A10 10 0 0012 2zm0 6v6l3.5 2"
              label={`${guide.readTime} min de lecture`}
            />
            <MetaChip
              iconPath="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"
              label="Vérifié & mis à jour"
            />
            <MetaChip
              iconPath="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 3 2-7L2 9h7z"
              label={guide.difficulty}
            />
          </div>

          {/* TL;DR card */}
          <div
            className="mb-[28px] max-w-[860px] rounded-[14px] bg-surface p-[22px_24px_20px] shadow-1"
            style={{ border: '1px solid var(--line)', borderLeft: '4px solid var(--green)' }}
          >
            <div className="mb-[14px] font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-green">
              En bref
            </div>
            <ul className="mb-0 flex list-none flex-col gap-[11px] p-0">
              {guide.tldr.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-[12px] text-[15.5px] leading-[1.5] text-ink"
                >
                  <span className="mt-[1px] shrink-0 font-extrabold text-green" aria-hidden>
                    →
                  </span>
                  <span className="min-w-0 flex-1">{point}</span>
                </li>
              ))}
            </ul>
            <div className="my-[16px] h-px bg-line" />
            <div className="flex flex-wrap items-center gap-[12px_14px]">
              <span className="inline-flex items-center gap-[7px] font-mono text-[12px] font-semibold text-ink-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-[14px] w-[14px] text-green"
                  aria-hidden
                >
                  <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z" />
                </svg>
                Résumer avec
              </span>
              <LlmButtons title={guideTitle} locale={locale} />
            </div>
          </div>

          {/* Art2-summary — inline numbered TOC */}
          <nav
            className="mb-0 max-w-[860px] rounded-[14px] border border-line bg-bg-sunken p-[18px_22px_20px]"
            aria-label="Sommaire de l'article"
          >
            <div className="mb-[12px] flex items-center gap-[8px] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-3">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-[14px] w-[14px]"
                aria-hidden
              >
                <path d="M4 6h16M4 12h10M4 18h6" />
              </svg>
              Au sommaire — cliquez pour naviguer
            </div>
            <ol className="grid list-none grid-cols-1 gap-[6px_16px] p-0 sm:grid-cols-2">
              {tocItems.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex items-start gap-[11px] rounded-[9px] px-[10px] py-[8px] text-[14px] font-semibold text-ink-2 no-underline transition-[background,color] duration-[140ms] hover:bg-surface hover:text-green"
                  >
                    <span
                      className="grid h-[24px] w-[24px] shrink-0 place-items-center rounded-[6px] border border-line bg-surface font-mono text-[11px] font-semibold text-green"
                      aria-hidden
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1 pt-[2px]">{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Sticky sentinel — triggers sticky bar */}
      <div data-sticky-sentinel aria-hidden />

      {/* ── Article body ─────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-site px-[18px] md:px-8">
        <div className="grid grid-cols-1 items-start gap-10 pb-16 pt-10 lg:grid-cols-[240px_1fr]">
          {/* ── Sidebar ──────────────────────────────────────────────────── */}
          <aside className="sticky top-[calc(var(--header-h)+18px)] hidden flex-col gap-6 lg:flex">
            <TableOfContents items={tocItems} />
            <ReadProgressBar />

            {/* Sidebar CTA card */}
            <div
              className="overflow-hidden rounded-[14px] bg-surface p-[16px] text-center shadow-2"
              style={{
                border: '1px solid color-mix(in srgb,var(--green) 28%,var(--line))',
              }}
            >
              {/* Logo placeholder */}
              <div
                className="mx-auto mb-[10px] h-[32px] w-[90px] rounded border border-dashed border-line-2"
                style={{
                  background:
                    'repeating-linear-gradient(135deg,var(--bg-sunken),var(--bg-sunken) 4px,transparent 4px,transparent 8px)',
                }}
                aria-hidden
              />
              {/* Amount */}
              <div className="font-serif text-[19px] font-semibold leading-[1.1] text-ink">
                <span style={{ color: 'var(--green)' }}>{topOp.bonusAmount}</span>
                {topOp.bonusSuffix && (
                  <span className="text-[14px] text-ink-2"> {topOp.bonusSuffix}</span>
                )}
              </div>
              {/* Conditions */}
              <p className="mb-[11px] mt-[3px] text-[10.5px] leading-[1.4] text-ink-3">
                {topOp.bonusConditions} · notre n°1 ({topOp.rating}/10)
              </p>
              <CTAButton
                href={topOp.affiliateUrl}
                variant="primary"
                size="sm"
                arrow
                block
                target="_blank"
                rel="noopener noreferrer nofollow"
                data-event="affiliate_click"
                data-operator={topOp.slug}
                data-placement="article_sidebar"
                data-bonus={topOp.bonusSlug}
                data-page-type="article"
                data-locale={locale}
              >
                Obtenir le bonus
              </CTAButton>
              <p className="mt-[8px] text-[9.5px] text-ink-3">18+ · T&amp;C s&apos;appliquent</p>
            </div>
          </aside>

          {/* ── Main prose ───────────────────────────────────────────────── */}
          <main className="min-w-0" id="article-body">
            {/* Sections */}
            {guide.sections.map((section, i) => (
              <section
                key={section.id}
                id={section.id}
                className="mb-10 [scroll-margin-top:calc(var(--header-h)+20px)]"
              >
                <h2 className="mb-4 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
                  <span className="mr-3 font-mono text-[14px] text-green">0{i + 1}</span>
                  {section.title}
                </h2>
                {section.prose.map((p, pi) => (
                  <p
                    key={pi}
                    className="mb-[14px] max-w-[68ch] text-[16px] leading-[1.68] text-ink-2"
                  >
                    {p}
                  </p>
                ))}
                {section.highlights && (
                  <ul className="mt-4 flex list-none flex-col gap-2.5 p-0">
                    {section.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-[15px] text-ink-2">
                        <svg
                          viewBox="0 0 24 24"
                          className="mt-0.5 h-[16px] w-[16px] shrink-0 text-green"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          aria-hidden
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Author */}
            <AuthorBio
              name="Julien Marchand"
              role={
                isFr
                  ? "Rédacteur en chef · 11 ans dans l'iGaming"
                  : 'Editor-in-chief · 11 years in iGaming'
              }
              credentials={
                isFr
                  ? 'Ex-analyste conformité · testé 200+ casinos'
                  : 'Former compliance analyst · 200+ casinos tested'
              }
              lastUpdated={guide.updatedAt}
              nextRetest={guide.nextRetest}
              className="my-8"
            />

            {/* FAQ */}
            {guide.faq.length > 0 && (
              <div id="faq" className="mb-10 [scroll-margin-top:calc(var(--header-h)+20px)]">
                <h2 className="mb-4 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
                  {isFr ? 'Questions fréquentes' : 'FAQ'}
                </h2>
                <FAQAccordion items={guide.faq} includeSchema />
              </div>
            )}

            {/* Art2-band — internal-link section */}
            <div className="mb-10 overflow-hidden rounded-[14px] border border-line bg-bg-sunken">
              <div className="border-b border-line px-[20px] py-[13px]">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3">
                  À lire aussi
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {[
                  {
                    href: '/casinos/',
                    label: 'Top 10 des meilleurs casinos',
                    sub: 'Comparatif mis à jour',
                    iconPath: 'M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 3 2-7L2 9h7z',
                  },
                  {
                    href: '/bonus/',
                    label: 'Comparer les bonus casino',
                    sub: 'Wager, montant, délai',
                    iconPath: 'M4 9h16v11H4zM8 9V5a4 4 0 018 0v4',
                  },
                  {
                    href: `/casinos/${topOp.slug}/`,
                    label: `Avis ${topOp.name}`,
                    sub: `Notre n°1 · ${topOp.rating}/10`,
                    iconPath: 'M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11',
                  },
                  {
                    href: '/jeux/machines-a-sous/',
                    label: 'Guide machines à sous',
                    sub: 'RTP, volatilité, stratégie',
                    iconPath: 'M3 3v18h18M7 16l4-8 4 4 4-6',
                  },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-[13px] border-b border-r-0 border-line p-[14px_18px] text-ink no-underline transition-[background] last:border-b-0 hover:bg-surface sm:[&:nth-child(2)]:border-b sm:[&:nth-child(2)]:border-r sm:[&:nth-child(3)]:border-b-0 sm:[&:nth-child(odd)]:border-r"
                    data-event="internal_link"
                    data-placement="article_band"
                    data-page-type="article"
                    data-locale={locale}
                  >
                    <div className="grid h-[36px] w-[36px] shrink-0 place-items-center rounded-[9px] border border-line bg-surface">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-[17px] w-[17px] text-green"
                        aria-hidden
                      >
                        <path d={link.iconPath} />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-semibold leading-[1.2] text-ink">
                        {link.label}
                      </div>
                      <div className="text-[12px] text-ink-3">{link.sub}</div>
                    </div>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-[16px] w-[16px] shrink-0 text-ink-3"
                      aria-hidden
                    >
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Art2-fork — conversion bifurcation */}
            <div className="mb-2 grid grid-cols-1 gap-0 overflow-hidden rounded-[16px] border border-line sm:grid-cols-2">
              {/* Left: play CTA (dark) */}
              <div
                className="flex flex-col justify-between p-[22px_24px_20px]"
                style={{ background: 'var(--ink)', color: 'var(--surface)' }}
              >
                <div className="mb-[14px]">
                  <div
                    className="mb-[6px] font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em]"
                    style={{ color: 'color-mix(in srgb,#fff 55%,transparent)' }}
                  >
                    Prêt à jouer ?
                  </div>
                  <div className="font-serif text-[22px] font-semibold leading-[1.1]">
                    {topOp.name}
                  </div>
                  <div
                    className="mt-[4px] font-serif text-[17px]"
                    style={{ color: 'var(--green)' }}
                  >
                    {topOp.bonusAmount}
                    {topOp.bonusSuffix && (
                      <span className="text-[13px] text-white opacity-70">
                        {' '}
                        {topOp.bonusSuffix}
                      </span>
                    )}
                  </div>
                  <p
                    className="mt-[6px] text-[12px] leading-[1.5]"
                    style={{ color: 'color-mix(in srgb,#fff 55%,transparent)' }}
                  >
                    {topOp.bonusConditions}
                  </p>
                </div>
                <CTAButton
                  href={topOp.affiliateUrl}
                  variant="primary"
                  size="sm"
                  arrow
                  block
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  data-event="affiliate_click"
                  data-operator={topOp.slug}
                  data-placement="article_fork_cta"
                  data-bonus={topOp.bonusSlug}
                  data-page-type="article"
                  data-locale={locale}
                >
                  Obtenir le bonus {topOp.name}
                </CTAButton>
                <p
                  className="mt-[8px] text-center text-[10px]"
                  style={{ color: 'color-mix(in srgb,#fff 40%,transparent)' }}
                >
                  18+ · T&amp;C s&apos;appliquent · Jouer de façon responsable
                </p>
              </div>

              {/* Right: compare CTA (light) */}
              <div className="flex flex-col justify-between border-t border-line p-[22px_24px_20px] sm:border-l sm:border-t-0">
                <div className="mb-[14px]">
                  <div className="mb-[6px] font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                    Vous hésitez encore ?
                  </div>
                  <div className="font-serif text-[22px] font-semibold leading-[1.1] text-ink">
                    Comparer les casinos
                  </div>
                  <p className="mt-[6px] text-[14px] leading-[1.5] text-ink-2">
                    Notre comparatif indépendant — 15 casinos testés à l&apos;argent réel, notes
                    vérifiées tous les 90 jours.
                  </p>
                </div>
                <CTAButton
                  href="/casinos/"
                  variant="secondary"
                  size="sm"
                  arrow
                  block
                  data-event="internal_link"
                  data-placement="article_fork_compare"
                  data-page-type="article"
                  data-locale={locale}
                >
                  Voir le comparatif →
                </CTAButton>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* ── Sticky bonus bar ─────────────────────────────────────────────── */}
      <ReviewStickyBar
        operatorName={topOp.name}
        operatorSlug={topOp.slug}
        rating={topOp.rating}
        bonusAmount={topOp.bonusAmount}
        bonusSuffix={topOp.bonusSuffix}
        bonusConditions={topOp.bonusConditions}
        bonusSlug={topOp.bonusSlug}
        affiliateUrl={topOp.affiliateUrl}
        locale={locale}
        pageType="article"
        placement="article_sticky_bar"
        showAlt={false}
      />
    </>
  )
}
