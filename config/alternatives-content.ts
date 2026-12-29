// Per-operator editorial content for /alternatives/[slug] pages.
// When an entry exists for a slug, the template renders enriched sections
// (why look elsewhere, top reasons to switch, who should stay, FAQ).
// When absent, the template falls back to its current generic rendering.
//
// Keep the bilingual structure FR/EN consistent — hreflang on the /alternatives
// routes expects both locales. Follow the editorial conventions (§9 vouvoiement,
// §16 sourcing léger, §7 no third-party competitor mention beyond catalogue).

export interface LocaleContent {
  fr: string
  en: string
}

export interface ReasonToSwitch {
  /** Short headline, e.g. "Vous voulez un bonus plus généreux". */
  title: LocaleContent
  /** 1-2 sentence explanation with concrete figures when possible. */
  body: LocaleContent
  /** Operator slugs we recommend for this specific reason (max 3). */
  recommendedSlugs: string[]
}

export interface AlternativesFaqItem {
  question: LocaleContent
  answer: LocaleContent
}

export interface AlternativesContent {
  /** Operator slug this content applies to (source operator). */
  slug: string
  /** Lead paragraph explaining the editorial angle. */
  whyLookElsewhere: LocaleContent
  /** Structured reasons with recommended alternatives per reason. */
  topReasonsToSwitch: ReasonToSwitch[]
  /** Paragraph describing the profile for whom the source operator remains best. */
  whoShouldStay: LocaleContent
  /** FAQ specific to this operator's alternatives, 3-5 items. */
  faq: AlternativesFaqItem[]
}

const entries: AlternativesContent[] = [
  // ── Cresus Casino ─────────────────────────────────────────────────────────
  {
    slug: 'cresus',
    whyLookElsewhere: {
      fr: "Crésus Casino est notre pick n°1 sur le marché français, mais il n'est pas taillé pour tous les profils. Trois limites peuvent justifier de regarder ailleurs : son plafond de retrait hebdomadaire de 5 000 €, l'absence d'application native, et sa licence Curaçao qui offre moins de recours qu'une licence européenne. Si l'un de ces points est bloquant pour vous, les quatre alternatives ci-dessous tiennent la comparaison critère par critère.",
      en: 'Crésus Casino is our n°1 pick for the French market, but it does not fit every profile. Three limits may push you elsewhere: its €5,000 weekly withdrawal cap, the absence of a native app, and its Curaçao licence which offers less recourse than a European licence. If any of these is a dealbreaker for you, the four alternatives below hold up criterion by criterion.',
    },
    topReasonsToSwitch: [
      {
        title: {
          fr: 'Vous dépassez souvent 5 000 € de retrait par semaine',
          en: 'You often withdraw more than €5,000 per week',
        },
        body: {
          fr: "Le plafond hebdomadaire de Crésus est de 5 000 €, cumulé toutes méthodes confondues. Pour un joueur régulier ou VIP qui retire plus, ce plafond force à étaler les retraits sur plusieurs semaines. Wild Sultan monte à 10 000 € par semaine et Lucky8 n'applique aucun plafond pour les comptes VIP confirmés.",
          en: 'Crésus caps weekly withdrawals at €5,000, all methods combined. A regular or VIP player who withdraws more will have to spread them across several weeks. Wild Sultan goes up to €10,000 weekly, and Lucky8 removes the cap entirely for confirmed VIP accounts.',
        },
        recommendedSlugs: ['wild-sultan', 'lucky8'],
      },
      {
        title: {
          fr: 'Vous voulez une application mobile native',
          en: 'You want a native mobile app',
        },
        body: {
          fr: "Crésus fonctionne en PWA, bien optimisée mais non téléchargeable depuis l'App Store ou Google Play. Les joueurs qui préfèrent une vraie app — notifications push, installation standard, performance supérieure sur les jeux live — se tournent vers Madnix et Magical Spin qui proposent des applications dédiées.",
          en: 'Crésus runs as a PWA, well optimised but not available on the App Store or Google Play. Players who prefer a native app — push notifications, standard install, better performance on live games — look at Madnix and Magical Spin, which ship dedicated apps.',
        },
        recommendedSlugs: ['madnix', 'magical-spin'],
      },
      {
        title: {
          fr: 'Vous voulez un casino 100 % crypto',
          en: 'You want a fully crypto-first casino',
        },
        body: {
          fr: 'Crésus accepte le Bitcoin mais reste conçu pour les paiements en euros. Pour un jeu intégralement en cryptomonnaies — dépôts, mises, retraits — Stake et BitcoinPenguin offrent des catalogues entièrement crypto-natifs avec des retraits sous 15 minutes en moyenne.',
          en: 'Crésus accepts Bitcoin but is designed around euro payments. For a fully crypto experience — deposits, bets, withdrawals — Stake and BitcoinPenguin offer catalogues built around crypto with withdrawals in under 15 minutes on average.',
        },
        recommendedSlugs: ['stake', 'bitcoin-penguin'],
      },
      {
        title: {
          fr: 'Vous préférez un bonus sans conditions de mise',
          en: 'You prefer a bonus without wagering requirements',
        },
        body: {
          fr: "Le bonus Crésus (200 € + 100 tours) est propre avec un wager raisonnable de 35×, mais il reste un bonus classique. Madnix propose des bonus structurellement sans wager : ce que vous gagnez avec le bonus est directement retirable, sans condition. L'offre monte à moins d'argent nominal mais le gain net est souvent meilleur.",
          en: 'The Crésus bonus (€200 + 100 spins) is clean with a reasonable 35× wager, but it remains a classic bonus. Madnix offers structurally wager-free bonuses: anything you win from the bonus is directly withdrawable, no conditions attached. The headline amount is smaller but the net gain is often better.',
        },
        recommendedSlugs: ['madnix'],
      },
    ],
    whoShouldStay: {
      fr: 'Si vous jouez principalement en euros, avec un budget mensuel sous 2 000 €, et que vous valorisez un support francophone réellement compétent, un wager modéré et un délai de retrait sous 24 h, Crésus reste le meilleur compromis du marché FR. Les alternatives ci-dessous valent le détour sur un critère précis — pas pour remplacer Crésus globalement.',
      en: 'If you play mainly in euros, with a monthly budget under €2,000, and you value a truly competent French-speaking support, moderate wagering and a 24-hour withdrawal window, Crésus remains the best overall FR option. The alternatives below are worth considering on a specific criterion — not as a wholesale replacement.',
    },
    faq: [
      {
        question: {
          fr: 'Quelle alternative à Crésus pour les gros retraits ?',
          en: 'Which alternative to Crésus for large withdrawals?',
        },
        answer: {
          fr: 'Wild Sultan avec son plafond de 10 000 €/semaine et Lucky8 (plafond levé pour les comptes VIP confirmés) sont les deux options sérieuses. Les deux conservent le délai de traitement court caractéristique du segment offshore premium.',
          en: 'Wild Sultan with its €10,000/week cap and Lucky8 (cap lifted for confirmed VIP accounts) are the two serious options. Both keep the short processing times typical of the premium offshore segment.',
        },
      },
      {
        question: {
          fr: 'Existe-t-il une alternative à Crésus avec licence européenne (MGA, UKGC) ?',
          en: 'Is there an alternative to Crésus with a European licence (MGA, UKGC)?',
        },
        answer: {
          fr: "Parmi les alternatives qui acceptent les joueurs français sans agrément ANJ, aucune n'est sous licence MGA Malte ou UKGC pour le marché FR — ces licences restreignent fortement la France. Dublinbet est l'une des rares à opérer sous licence Isle of Man, alternative européenne moins stricte que MGA mais reconnue.",
          en: 'Among the alternatives that accept French players without an ANJ licence, none hold an MGA Malta or UKGC licence for the FR market — these licences heavily restrict France. Dublinbet is one of the few to operate under an Isle of Man licence, a European alternative less strict than MGA but recognised.',
        },
      },
      {
        question: {
          fr: 'Puis-je garder mon compte Crésus et en ouvrir un autre en parallèle ?',
          en: 'Can I keep my Crésus account and open another one in parallel?',
        },
        answer: {
          fr: 'Oui, les CGU de Crésus n\'interdisent pas d\'avoir un compte chez un autre opérateur. Chaque casino applique en revanche ses propres règles de bonus — attention aux restrictions "un bonus de bienvenue par foyer/IP" qui existent chez certains groupes partageant la même infrastructure.',
          en: 'Yes, the Crésus terms do not prevent you from holding an account at another operator. Each casino applies its own bonus rules — beware of "one welcome bonus per household/IP" restrictions that exist within some groups sharing the same infrastructure.',
        },
      },
    ],
  },

  // ── Lucky8 ────────────────────────────────────────────────────────────────
  {
    slug: 'lucky8',
    whyLookElsewhere: {
      fr: "Lucky8 fait partie des trois casinos offshore de référence pour le marché français, avec un programme VIP Privilege Club reconnu et un catalogue solide. Deux profils peuvent trouver ailleurs mieux adapté : les joueurs qui cherchent un bonus de bienvenue plus agressif (Wild Sultan et Madnix frappent plus fort à l'inscription), et ceux qui privilégient l'expérience crypto-first (Stake, BitcoinPenguin).",
      en: 'Lucky8 is one of the three reference offshore casinos for the French market, with a recognised Privilege Club VIP programme and a solid catalogue. Two profiles may find better fit elsewhere: players looking for a more aggressive welcome bonus (Wild Sultan and Madnix hit harder at sign-up), and those prioritising a crypto-first experience (Stake, BitcoinPenguin).',
    },
    topReasonsToSwitch: [
      {
        title: {
          fr: 'Vous voulez un bonus de bienvenue plus conséquent',
          en: 'You want a larger welcome bonus',
        },
        body: {
          fr: "Lucky8 propose un bonus de 150 % jusqu'à 450 € — correct mais modeste par rapport à la concurrence. Wild Sultan monte à 150 % jusqu'à 750 € + 140 tours gratuits, et Madnix propose un bonus sans conditions de mise qui rend les gains directement retirables.",
          en: 'Lucky8 offers a 150% bonus up to €450 — correct but modest compared to the competition. Wild Sultan goes up to 150% up to €750 + 140 free spins, and Madnix offers a wager-free bonus making winnings directly withdrawable.',
        },
        recommendedSlugs: ['wild-sultan', 'madnix'],
      },
      {
        title: {
          fr: 'Vous voulez un casino 100 % crypto avec retraits instantanés',
          en: 'You want a 100% crypto casino with instant withdrawals',
        },
        body: {
          fr: 'Lucky8 accepte Bitcoin mais reste centré euros. Pour une expérience crypto-native avec retraits sous 15 minutes en moyenne, Stake (plus gros casino crypto mondial) et BitcoinPenguin sont les deux références. Les deux acceptent les joueurs français sans KYC immédiat.',
          en: 'Lucky8 accepts Bitcoin but remains euro-centric. For a crypto-native experience with withdrawals in under 15 minutes on average, Stake (the largest crypto casino globally) and BitcoinPenguin are the two benchmarks. Both accept French players without immediate KYC.',
        },
        recommendedSlugs: ['stake', 'bitcoin-penguin'],
      },
      {
        title: {
          fr: 'Vous voulez un programme VIP moins sélectif',
          en: 'You want a less selective VIP programme',
        },
        body: {
          fr: "Le Privilege Club de Lucky8 fonctionne sur invitation, ce qui limite l'accès aux VIP identifiés par l'opérateur. Wild Sultan applique la même logique. Madnix propose un programme VIP révisé plus accessible, avec des paliers transparents dès les premiers dépôts.",
          en: "Lucky8's Privilege Club works by invitation, which limits access to VIPs identified by the operator. Wild Sultan uses the same logic. Madnix offers a revised VIP programme more accessible, with transparent tiers from the first deposits.",
        },
        recommendedSlugs: ['madnix'],
      },
      {
        title: {
          fr: 'Vous préférez un casino avec live-chat 24h/24',
          en: 'You want 24/7 live chat support',
        },
        body: {
          fr: "Lucky8 propose un chat en soirée, pas en continu. Pour un support 24/7 en français, Crésus (chat 7j/7 avec temps d'attente moyen de 2 minutes testé) et Casinozer sont les deux options qui tiennent la promesse à toute heure.",
          en: 'Lucky8 offers chat in the evening, not around the clock. For 24/7 French support, Crésus (7-day chat with a tested 2-minute average wait) and Casinozer are the two options that deliver at any hour.',
        },
        recommendedSlugs: ['cresus', 'casinozer'],
      },
    ],
    whoShouldStay: {
      fr: 'Lucky8 reste un choix très solide pour les joueurs qui valorisent un programme VIP mature (Privilege Club bien construit), un cashback hebdomadaire activé par défaut, et un catalogue équilibré entre slots et live. Si vous avez déjà atteint un statut VIP chez eux, les alternatives ci-dessous ne justifient pas forcément un changement.',
      en: 'Lucky8 remains a very solid choice for players who value a mature VIP programme (well-built Privilege Club), weekly cashback enabled by default, and a catalogue balanced between slots and live. If you already hold VIP status with them, the alternatives below do not necessarily justify switching.',
    },
    faq: [
      {
        question: {
          fr: 'Quelle alternative à Lucky8 pour un meilleur bonus de bienvenue ?',
          en: 'Which alternative to Lucky8 for a better welcome bonus?',
        },
        answer: {
          fr: "Wild Sultan (jusqu'à 750 € + 140 tours) et Madnix (bonus sans conditions de mise) sont les deux options qui battent clairement le 450 € de Lucky8. Le choix dépend du profil : nominal élevé avec wager classique, ou nominal modéré avec gains directement retirables.",
          en: 'Wild Sultan (up to €750 + 140 spins) and Madnix (wager-free bonus) clearly beat the €450 Lucky8 bonus. The choice depends on profile: higher nominal with classic wager, or moderate nominal with directly withdrawable winnings.',
        },
      },
      {
        question: {
          fr: 'Lucky8 et Crésus appartiennent-ils au même groupe ?',
          en: 'Do Lucky8 and Crésus belong to the same group?',
        },
        answer: {
          fr: "Les deux opérateurs sont indépendants et distincts. Vous pouvez détenir un compte chez chacun sans restriction côté KYC ou bonus. Chacun applique ses propres CGU en matière d'auto-exclusion et de plafonds.",
          en: 'The two operators are independent and separate. You can hold an account with each without KYC or bonus restrictions. Each applies its own terms on self-exclusion and limits.',
        },
      },
      {
        question: {
          fr: 'Puis-je transférer mon statut VIP de Lucky8 vers un autre casino ?',
          en: 'Can I transfer my Lucky8 VIP status to another casino?',
        },
        answer: {
          fr: "Non, les statuts VIP ne sont jamais transférables entre opérateurs offshore — chacun calcule ses paliers selon son propre volume d'activité. Changer de casino implique de repartir de zéro côté VIP, ce qui peut prendre 3 à 6 mois pour reconstruire un équivalent.",
          en: 'No, VIP statuses are never transferable between offshore operators — each one calculates its tiers from its own activity volume. Switching casinos means starting from zero on the VIP side, which can take 3 to 6 months to rebuild an equivalent.',
        },
      },
    ],
  },

  // ── Madnix ────────────────────────────────────────────────────────────────
  {
    slug: 'madnix',
    whyLookElsewhere: {
      fr: 'Madnix se démarque par son bonus sans conditions de mise — un argument fort pour qui a déjà été frustré par des wagers 40× ou 50×. Mais le format a ses limites : le bonus nominal est plus modeste, et le catalogue reste en dessous des 2 000 jeux des leaders du segment. Trois raisons concrètes peuvent justifier de regarder ailleurs.',
      en: 'Madnix stands out with its wager-free bonus — a strong argument for anyone who has been frustrated by 40× or 50× wagering requirements. But the format has limits: the headline bonus is more modest, and the catalogue stays below the 2,000+ titles of segment leaders. Three concrete reasons may justify looking elsewhere.',
    },
    topReasonsToSwitch: [
      {
        title: {
          fr: 'Vous voulez un catalogue de jeux plus large',
          en: 'You want a wider game catalogue',
        },
        body: {
          fr: 'Madnix tourne autour de 1 500 jeux, suffisant mais inférieur à Crésus (2 100+) et Wild Sultan (2 000+). Si vous aimez explorer les sorties récentes des studios Hacksaw Gaming, Nolimit City ou Push Gaming, les deux alternatives couvrent mieux les nouveautés.',
          en: 'Madnix hosts around 1,500 games, enough but below Crésus (2,100+) and Wild Sultan (2,000+). If you like exploring recent releases from Hacksaw Gaming, Nolimit City or Push Gaming, the two alternatives cover newcomers more thoroughly.',
        },
        recommendedSlugs: ['cresus', 'wild-sultan'],
      },
      {
        title: {
          fr: 'Vous préférez un bonus nominal plus élevé',
          en: 'You prefer a higher headline bonus',
        },
        body: {
          fr: "Le bonus sans wager de Madnix est propre mais plafonné. Pour un montant nominal plus élevé avec des conditions de mise classiques (35× à 40×), Wild Sultan et Crésus offrent respectivement 750 € et 200 € + 100 tours — le gain potentiel est plus important si vous êtes à l'aise avec le wager.",
          en: 'The Madnix wager-free bonus is clean but capped. For a higher headline amount with classic wagering (35× to 40×), Wild Sultan and Crésus offer respectively €750 and €200 + 100 spins — potential winnings are larger if you are comfortable with wagering.',
        },
        recommendedSlugs: ['wild-sultan', 'cresus'],
      },
      {
        title: {
          fr: 'Vous voulez un casino crypto avec retraits instantanés',
          en: 'You want a crypto casino with instant withdrawals',
        },
        body: {
          fr: "Madnix accepte le Bitcoin mais reste hybride fiat/crypto. Pour une expérience 100 % crypto avec retraits sous 15 minutes et aucun KYC jusqu'à 2 BTC cumulés (soit plusieurs dizaines de milliers d'euros), Stake est la référence mondiale du segment.",
          en: 'Madnix accepts Bitcoin but remains hybrid fiat/crypto. For a 100% crypto experience with withdrawals under 15 minutes and no KYC up to 2 BTC cumulative (tens of thousands of euros), Stake is the global benchmark in the segment.',
        },
        recommendedSlugs: ['stake'],
      },
      {
        title: {
          fr: 'Vous êtes un gros joueur et visez un programme VIP mature',
          en: 'You are a high-roller aiming for a mature VIP programme',
        },
        body: {
          fr: 'Le programme VIP de Madnix a été révisé récemment mais reste moins établi que ceux de Lucky8 (Privilege Club) et Wild Sultan (VIP sur invitation avec cashback 10 % instantané). Pour un volume mensuel supérieur à 2 000 € de mises, ces deux alternatives offrent un retour plus structuré.',
          en: "Madnix's VIP programme was recently revised but remains less established than Lucky8's (Privilege Club) and Wild Sultan's (invitation-only VIP with 10% instant cashback). For a monthly wagering volume above €2,000, those two alternatives offer a more structured return.",
        },
        recommendedSlugs: ['lucky8', 'wild-sultan'],
      },
    ],
    whoShouldStay: {
      fr: "Madnix reste l'arme la plus efficace pour les joueurs occasionnels qui veulent éviter la mécanique du wager sans y réfléchir : vous recevez le bonus, vous jouez, vous retirez vos gains directement. Si vous jouez quelques fois par mois avec un budget sous 300 € et que vous détestez calculer un wager, Madnix reste le meilleur choix du lot.",
      en: 'Madnix remains the most effective weapon for casual players who want to avoid wagering mechanics altogether: you get the bonus, you play, you withdraw the winnings directly. If you play a few times a month with a budget under €300 and you hate calculating wagers, Madnix remains the best pick.',
    },
    faq: [
      {
        question: {
          fr: 'Le bonus sans wager de Madnix est-il réellement sans aucune condition ?',
          en: 'Is the Madnix wager-free bonus truly without any condition?',
        },
        answer: {
          fr: "Le bonus est sans conditions de mise au sens strict : les gains issus du bonus sont directement retirables, sans wager à remplir. Deux restrictions résiduelles existent toutefois : une mise maximale par tour pendant la période du bonus (généralement 5 €), et un délai pour l'utiliser (7 à 14 jours selon l'offre).",
          en: 'The bonus is wager-free in the strict sense: winnings from the bonus are directly withdrawable, no wagering to meet. Two residual restrictions still exist: a maximum bet per spin during the bonus period (generally €5), and a time window to use it (7 to 14 days depending on the offer).',
        },
      },
      {
        question: {
          fr: 'Puis-je utiliser Madnix et une autre alternative en parallèle ?',
          en: 'Can I use Madnix and another alternative in parallel?',
        },
        answer: {
          fr: "Oui, aucune restriction côté Madnix. C'est même une stratégie courante : garder Madnix pour les sessions courtes avec bonus sans wager, et un autre casino (Crésus ou Wild Sultan) pour les sessions longues avec un catalogue plus large.",
          en: "Yes, no restriction on Madnix's side. It is even a common strategy: keep Madnix for short sessions with wager-free bonus, and another casino (Crésus or Wild Sultan) for longer sessions with a wider catalogue.",
        },
      },
      {
        question: {
          fr: 'Madnix est-il plus adapté aux débutants que ses alternatives ?',
          en: 'Is Madnix more beginner-friendly than its alternatives?',
        },
        answer: {
          fr: "Oui, essentiellement grâce au bonus sans wager qui supprime la mécanique la plus complexe à comprendre pour un nouveau joueur. L'interface est également plus simple que celle des concurrents. Pour un premier compte casino, Madnix est un choix défendable.",
          en: 'Yes, mainly thanks to the wager-free bonus which removes the most complex mechanic for a new player to understand. The interface is also simpler than competitors. For a first casino account, Madnix is a defensible choice.',
        },
      },
    ],
  },
]

/** Map slug → enriched alternatives content for O(1) lookup. */
export const alternativesContentBySlug = new Map<string, AlternativesContent>(
  entries.map((e) => [e.slug, e])
)

/** Returns the enriched content for a slug, or null if not yet written. */
export function getAlternativesContent(slug: string): AlternativesContent | null {
  return alternativesContentBySlug.get(slug) ?? null
}
