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
          fr: "Le bonus Crésus (200 € + 100 tours) est propre avec un wager raisonnable de 35×, mais il reste un bonus classique. Casinozer propose 100 free spins structurellement sans conditions de mise à l'inscription — les gains sont directement retirables (plafond 250 €), format rare sur le marché offshore FR.",
          en: 'The Crésus bonus (€200 + 100 spins) is clean with a reasonable 35× wager, but it remains a classic bonus. Casinozer offers 100 free spins structurally wager-free at sign-up — winnings are directly withdrawable (€250 cap), a rare format on the FR offshore market.',
        },
        recommendedSlugs: ['casinozer'],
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
          fr: "Lucky8 propose un bonus de 150 % jusqu'à 450 € — correct mais modeste par rapport à la concurrence. Wild Sultan monte à 150 % jusqu'à 750 € + 140 tours gratuits, et Madnix propose un bonus nominal supérieur (300 € + 100 tours) avec un wager classique de 40×, intéressant pour qui a un budget suffisant pour dérouler les mises.",
          en: 'Lucky8 offers a 150% bonus up to €450 — correct but modest compared to the competition. Wild Sultan goes up to 150% up to €750 + 140 free spins, and Madnix offers a higher nominal bonus (€300 + 100 spins) with a classic 40× wager, worthwhile for players with the budget to meet the wagering.',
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
          fr: "Wild Sultan (jusqu'à 750 € + 140 tours, wager 30×) et Madnix (300 € + 100 tours, wager 40×) sont les deux options qui battent clairement le 450 € de Lucky8 en nominal. Wild Sultan a le wager le plus bas du trio, Madnix a le catalogue le plus large (3 047 jeux) pour dérouler les mises du wager plus facilement. Pour un bonus réellement sans condition de mise, voir plutôt Casinozer (100 FS sans wager à l'inscription).",
          en: 'Wild Sultan (up to €750 + 140 spins, 30× wager) and Madnix (€300 + 100 spins, 40× wager) clearly beat the €450 Lucky8 bonus in nominal terms. Wild Sultan has the lowest wager of the trio, Madnix has the widest catalogue (3,047 games) to roll wagering more easily. For a truly wager-free bonus, see Casinozer instead (100 FS wager-free at sign-up).',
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
      fr: "Madnix se démarque par un gros catalogue (3 047 jeux précisément sourcés en juin 2026) et son système de missions quotidiennes de fidélité — un argument fort pour qui aime explorer de nouveaux titres et aime la mécanique d'engagement court-terme. Mais le wager de 40× sur son bonus de bienvenue (300 € + 100 tours) reste au-dessus de notre seuil de recommandation, et le support francophone est moins réactif la nuit. Trois raisons concrètes peuvent justifier de regarder ailleurs.",
      en: 'Madnix stands out with a large catalogue (3,047 games precisely sourced in June 2026) and its daily missions loyalty system — a strong argument for anyone who likes exploring new titles and short-term engagement mechanics. But the 40× wagering on its welcome bonus (€300 + 100 spins) remains above our recommendation threshold, and French support is less responsive at night. Three concrete reasons may justify looking elsewhere.',
    },
    topReasonsToSwitch: [
      {
        title: {
          fr: 'Vous voulez un wager plus accessible',
          en: 'You want a more accessible wagering requirement',
        },
        body: {
          fr: "Le wager de 40× sur le bonus Madnix (300 € + 100 tours) est au-dessus de notre seuil de recommandation (35×). Pour un wager plus souple à nominal comparable, Crésus (35× sur 200 € + 100 tours) et Wild Sultan (30× sur jusqu'à 750 € + 140 tours) sont les deux alternatives directes — même licence Curaçao, mêmes garanties pratiques.",
          en: 'The 40× wager on the Madnix bonus (€300 + 100 spins) is above our recommendation threshold (35×). For a more accessible wager at comparable nominal, Crésus (35× on €200 + 100 spins) and Wild Sultan (30× on up to €750 + 140 spins) are the two direct alternatives — same Curaçao licence, same practical guarantees.',
        },
        recommendedSlugs: ['cresus', 'wild-sultan'],
      },
      {
        title: {
          fr: 'Vous préférez un bonus structurellement sans conditions de mise',
          en: 'You prefer a structurally wager-free bonus',
        },
        body: {
          fr: "Le bonus Madnix est classique (wager 40×). Pour un bonus réellement sans conditions de mise à l'inscription, Casinozer propose 100 free spins wager-free avec gains directement retirables (plafond 250 €) — format rare sur le marché offshore FR.",
          en: 'The Madnix bonus is classic (40× wager). For a truly wager-free sign-up bonus, Casinozer offers 100 free spins wager-free with winnings directly withdrawable (€250 cap) — a rare format on the FR offshore market.',
        },
        recommendedSlugs: ['casinozer'],
      },
      {
        title: {
          fr: 'Vous voulez un casino crypto avec retraits instantanés',
          en: 'You want a crypto casino with instant withdrawals',
        },
        body: {
          fr: "Madnix accepte le Bitcoin mais reste centré fiat. Pour une expérience 100 % crypto avec retraits sous 15 minutes et KYC différé jusqu'à 2 BTC cumulés (soit plusieurs dizaines de milliers d'euros), Stake est la référence mondiale du segment ; BC.Game propose un seuil KYC encore plus élevé (3 BTC) et un accès France sans VPN.",
          en: 'Madnix accepts Bitcoin but stays fiat-centric. For a 100% crypto experience with withdrawals under 15 minutes and deferred KYC up to 2 BTC cumulated (tens of thousands of euros), Stake is the global segment benchmark; BC.Game offers an even higher KYC threshold (3 BTC) and France access without VPN.',
        },
        recommendedSlugs: ['stake', 'bc-game'],
      },
      {
        title: {
          fr: 'Vous êtes un gros joueur et visez un programme VIP mature',
          en: 'You are a high-roller aiming for a mature VIP programme',
        },
        body: {
          fr: 'Le programme de missions quotidiennes Madnix est ludique mais reste moins structuré pour les gros volumes que ceux de Lucky8 (Privilege Club sur invitation) et Wild Sultan (VIP sur invitation avec cashback 10 % instantané). Pour un volume mensuel supérieur à 2 000 € de mises, ces deux alternatives offrent un retour plus prévisible.',
          en: "The Madnix daily missions programme is engaging but less structured for high volumes than Lucky8's (Privilege Club by invitation) and Wild Sultan's (invitation-only VIP with 10% instant cashback). For monthly wagering above €2,000, those two alternatives offer a more predictable return.",
        },
        recommendedSlugs: ['lucky8', 'wild-sultan'],
      },
    ],
    whoShouldStay: {
      fr: "Madnix reste très solide pour les joueurs qui explorent régulièrement de nouveaux titres (3 047 jeux précisément sourcés en juin 2026, l'un des plus gros catalogues offshore FR) et qui apprécient la mécanique des missions quotidiennes de fidélité pour l'engagement court-terme. Si vous jouez plusieurs fois par semaine avec un budget suffisant pour dérouler le wager de 40×, et que la variété du catalogue prime sur les conditions de bonus, Madnix reste un choix défendable.",
      en: 'Madnix remains very solid for players who regularly explore new titles (3,047 games precisely sourced in June 2026, one of the largest FR offshore catalogues) and who appreciate the daily missions loyalty mechanic for short-term engagement. If you play several times a week with a budget enough to roll the 40× wager, and variety of catalogue matters more than bonus terms, Madnix remains a defensible choice.',
    },
    faq: [
      {
        question: {
          fr: 'Le bonus de bienvenue Madnix a-t-il vraiment un wager de 40× ?',
          en: 'Does the Madnix welcome bonus really have a 40× wager?',
        },
        answer: {
          fr: 'Oui. Le bonus de 300 € + 100 tours est crédité après un premier dépôt de 20 € minimum, avec un wager de 40× sur le montant du bonus — soit 12 000 € cumulés à miser avant de retirer les gains issus du bonus. Les machines à sous contribuent à 100 %, les jeux de table à 10 % seulement. Délai de 30 jours. Pour un wager plus souple, Crésus (35×) et Wild Sultan (30×) sont les alternatives directes à nominal comparable.',
          en: 'Yes. The €300 + 100 spins bonus is credited after a first deposit of at least €20, with a 40× wagering requirement on the bonus amount — i.e. €12,000 cumulated to roll before withdrawing bonus winnings. Slots contribute 100%, table games 10% only. 30-day window. For a more lenient wager, Crésus (35×) and Wild Sultan (30×) are the direct alternatives at comparable nominal.',
        },
      },
      {
        question: {
          fr: 'Puis-je utiliser Madnix et une autre alternative en parallèle ?',
          en: 'Can I use Madnix and another alternative in parallel?',
        },
        answer: {
          fr: "Oui, aucune restriction côté Madnix. C'est même une stratégie courante : garder Madnix comme compte principal pour son gros catalogue (3 047 jeux) et ses missions quotidiennes, et ouvrir Crésus ou Wild Sultan en complément pour leurs wagers plus accessibles (35× et 30×) lorsque vous voulez débloquer un bonus plus rapidement.",
          en: "Yes, no restriction on Madnix's side. It is even a common strategy: keep Madnix as your main account for its large catalogue (3,047 games) and daily missions, and open Crésus or Wild Sultan on the side for their more accessible wagering (35× and 30×) when you want to unlock a bonus more quickly.",
        },
      },
      {
        question: {
          fr: 'Madnix est-il plus adapté aux débutants que ses alternatives ?',
          en: 'Is Madnix more beginner-friendly than its alternatives?',
        },
        answer: {
          fr: "Pas forcément pour un premier compte casino : le wager de 40× sur le bonus de bienvenue reste au-dessus de notre seuil de recommandation, ce qui demande déjà une bonne compréhension de la mécanique. Pour un vrai premier compte, Crésus (wager 35×, support FR 7j/7 testé 2 min, retraits < 24 h) est le choix plus direct. Madnix prend l'avantage pour un joueur qui a déjà l'habitude du wager et veut explorer un gros catalogue (3 047 jeux).",
          en: 'Not necessarily for a first casino account: the 40× wagering on the welcome bonus is above our recommendation threshold, which already requires a good understanding of the mechanic. For a true first account, Crésus (35× wager, 7-day FR support tested at 2 min, withdrawals under 24h) is the more direct choice. Madnix takes the edge for a player already familiar with wagering who wants to explore a large catalogue (3,047 games).',
        },
      },
    ],
  },

  // ── Stake Casino ──────────────────────────────────────────────────────────
  {
    slug: 'stake',
    whyLookElsewhere: {
      fr: "Stake est la référence mondiale du casino crypto, mais trois limites peuvent pousser à regarder ailleurs : les restrictions géographiques régulières sur la France qui peuvent forcer à utiliser un VPN, l'absence totale de méthodes fiat (crypto exclusif), et un seuil VIP élitiste (10 000 € misés pour Bronze). Si l'un de ces points est bloquant, les alternatives ci-dessous couvrent le besoin crypto sans-KYC avec un meilleur accès France.",
      en: 'Stake is the global reference for crypto casinos, but three limits may push you elsewhere: recurring geographic restrictions on France that may force a VPN, the complete absence of fiat methods (crypto only), and an elitist VIP threshold (€10,000 wagered for Bronze). If any is a dealbreaker, the alternatives below cover the no-KYC crypto need with better France access.',
    },
    topReasonsToSwitch: [
      {
        title: {
          fr: 'Vous voulez un accès France sans VPN',
          en: 'You want France access without a VPN',
        },
        body: {
          fr: "Stake restreint parfois l'accès depuis la France, ce qui impose un VPN et expose à un blocage KYC lors d'un retrait. BC.Game accepte directement les joueurs français sans restriction géographique visible, et BitcoinPenguin est accessible depuis la France via son domaine .org principal.",
          en: 'Stake sometimes restricts France access, forcing a VPN and risking a KYC block at withdrawal. BC.Game accepts French players directly with no visible geographic restriction, and BitcoinPenguin is accessible from France via its main .org domain.',
        },
        recommendedSlugs: ['bc-game', 'bitcoin-penguin'],
      },
      {
        title: {
          fr: 'Vous voulez un bonus de bienvenue structuré',
          en: 'You want a structured welcome bonus',
        },
        body: {
          fr: "Stake refuse le format bonus classique au profit des Daily Races (100 000 $/jour distribués par ranking). Les joueurs qui préfèrent un bonus garanti à l'inscription — montant fixe avec wager — trouvent mieux chez BC.Game (jusqu'à 20 000 $ sur 4 dépôts) ou BitStarz (500 € + 180 tours, hybride fiat/crypto).",
          en: 'Stake refuses the classic bonus format in favour of Daily Races ($100,000/day distributed by ranking). Players who prefer a guaranteed sign-up bonus — fixed amount with wager — find better at BC.Game (up to $20,000 across 4 deposits) or BitStarz (€500 + 180 spins, hybrid fiat/crypto).',
        },
        recommendedSlugs: ['bc-game', 'bitstarz'],
      },
      {
        title: {
          fr: 'Vous voulez un casino hybride fiat et crypto',
          en: 'You want a hybrid fiat and crypto casino',
        },
        body: {
          fr: "Stake est 100 % crypto, aucune méthode fiat disponible. Pour un joueur qui veut déposer en euros par carte bancaire OU en crypto selon l'envie, BitStarz est l'une des rares plateformes à offrir les deux sans friction, avec un KYC différé jusqu'à 2 500 € cumulés.",
          en: 'Stake is 100% crypto, no fiat method available. For a player who wants to deposit in euros by bank card OR in crypto on demand, BitStarz is one of the rare platforms that offers both without friction, with deferred KYC up to €2,500 cumulated.',
        },
        recommendedSlugs: ['bitstarz'],
      },
      {
        title: {
          fr: 'Vous cherchez un rakeback continu plutôt que des Daily Races',
          en: 'You want continuous rakeback rather than Daily Races',
        },
        body: {
          fr: 'Les Daily Races de Stake récompensent les gros volumes quotidiens — moins intéressant pour un joueur régulier à budget moyen. Rollbit et Shuffle proposent un rakeback continu (distribué en temps réel sur chaque mise), format plus prévisible et accessible aux volumes moyens.',
          en: "Stake's Daily Races reward high daily volumes — less interesting for a regular player with a moderate budget. Rollbit and Shuffle offer continuous rakeback (distributed in real time on each bet), a more predictable format accessible to moderate volumes.",
        },
        recommendedSlugs: ['rollbit', 'shuffle'],
      },
    ],
    whoShouldStay: {
      fr: 'Si vous êtes un joueur crypto confirmé, acceptant un VPN et vigilant au KYC, et que vous valorisez les Stake Originals Provably Fair (Plinko, Mines, Crash) et les partenariats sport premium (UFC, F1), Stake reste la référence du segment. Pour un gros volume quotidien, les Daily Races 100 000 $ sont inégalées. Les alternatives ci-dessous valent le détour sur un critère précis — accès France, bonus structuré, hybride fiat — pas pour remplacer Stake globalement.',
      en: 'If you are an experienced crypto player, comfortable with a VPN and vigilant about KYC, and you value Stake Originals Provably Fair (Plinko, Mines, Crash) and premium sports partnerships (UFC, F1), Stake remains the segment reference. For high daily volumes, the $100,000 Daily Races are unmatched. The alternatives below are worth it on a specific criterion — France access, structured bonus, hybrid fiat — not as a wholesale replacement.',
    },
    faq: [
      {
        question: {
          fr: 'Quelle alternative à Stake pour un joueur français sans VPN ?',
          en: 'Which alternative to Stake for a French player without VPN?',
        },
        answer: {
          fr: 'BC.Game est actuellement la meilleure option : accessible directement depuis la France, 150+ cryptos acceptées, seuil KYC différé à 3 BTC (plus souple que Stake). BitcoinPenguin reste aussi accessible depuis la France, avec une focale 100 % anonymat crypto.',
          en: 'BC.Game is currently the best option: accessible from France directly, 150+ cryptos accepted, deferred KYC up to 3 BTC (more lenient than Stake). BitcoinPenguin also stays accessible from France, with a 100% crypto anonymity focus.',
        },
      },
      {
        question: {
          fr: 'Puis-je conserver un compte Stake et en ouvrir un autre en parallèle ?',
          en: 'Can I keep a Stake account and open another in parallel?',
        },
        answer: {
          fr: "Oui, les CGU de Stake n'interdisent pas la détention de comptes chez d'autres opérateurs. Stratégie courante : garder Stake pour les sessions crypto haut volume et les Daily Races, et ouvrir BitStarz ou BC.Game pour les bonus de bienvenue structurés ou les sessions en fiat.",
          en: "Yes, Stake's terms do not prevent holding accounts at other operators. Common strategy: keep Stake for high-volume crypto sessions and Daily Races, and open BitStarz or BC.Game for structured welcome bonuses or fiat sessions.",
        },
      },
      {
        question: {
          fr: 'Le seuil KYC de Stake est-il vraiment 2 BTC pour un joueur français ?',
          en: "Is Stake's KYC threshold really 2 BTC for a French player?",
        },
        answer: {
          fr: 'Le seuil nominal publié est de 2 BTC cumulés sur retraits. En pratique, le KYC peut être déclenché plus tôt si Stake détecte une IP française persistante ou un signal AML du prestataire de paiement. Pour un KYC réellement différé plus longtemps, BC.Game (3 BTC) est le meilleur candidat du segment.',
          en: 'The nominal threshold published is 2 BTC cumulated on withdrawals. In practice, KYC can trigger earlier if Stake detects a persistent French IP or an AML signal from the payment processor. For a truly longer-deferred KYC, BC.Game (3 BTC) is the best candidate in the segment.',
        },
      },
    ],
  },

  // ── BC.Game ───────────────────────────────────────────────────────────────
  {
    slug: 'bc-game',
    whyLookElsewhere: {
      fr: "BC.Game est l'un des deux plus gros casinos crypto du marché avec 8 000+ jeux et un KYC différé jusqu'à 3 BTC, mais son bonus de bienvenue complexe (étalé sur 4 dépôts avec wager 40×) et son support francophone limité peuvent décevoir les joueurs qui veulent plus de simplicité ou un chat français réellement réactif. Les alternatives ci-dessous couvrent ces besoins.",
      en: 'BC.Game is one of the two largest crypto casinos with 8,000+ games and KYC deferred up to 3 BTC, but its complex welcome bonus (spread across 4 deposits with 40× wagering) and limited French support may disappoint players who want more simplicity or truly responsive French chat. The alternatives below cover those needs.',
    },
    topReasonsToSwitch: [
      {
        title: {
          fr: 'Vous voulez un support francophone 24/7 réellement réactif',
          en: 'You want truly responsive 24/7 French support',
        },
        body: {
          fr: "BC.Game dispose d'une interface française mais le volume du support francophone est limité — les réponses sont plus précises en anglais. Pour un chat FR 24/7 testé sous 2 minutes, Stake est la référence du segment crypto ; Crésus propose l'équivalent côté fiat/hybride.",
          en: 'BC.Game has a French interface but French support volume is limited — answers are more precise in English. For 24/7 FR chat tested under 2 minutes, Stake is the crypto-segment benchmark; Crésus offers the equivalent on the fiat/hybrid side.',
        },
        recommendedSlugs: ['stake', 'cresus'],
      },
      {
        title: {
          fr: 'Vous préférez un bonus de bienvenue simple',
          en: 'You prefer a simple welcome bonus',
        },
        body: {
          fr: "Le bonus BC.Game jusqu'à 20 000 $ est étalé sur 4 dépôts avec wagers distincts — complexe à optimiser. BitStarz (500 € + 180 tours en un seul bonus de bienvenue classique) et Shuffle (rakeback 10 % en continu, pas de bonus à débloquer) proposent des formats plus lisibles.",
          en: 'The BC.Game bonus up to $20,000 is spread across 4 deposits with distinct wagers — complex to optimise. BitStarz (€500 + 180 spins in a single classic welcome bonus) and Shuffle (10% continuous rakeback, no bonus to unlock) offer more readable formats.',
        },
        recommendedSlugs: ['bitstarz', 'shuffle'],
      },
      {
        title: {
          fr: 'Vous voulez un casino hybride fiat et crypto',
          en: 'You want a hybrid fiat and crypto casino',
        },
        body: {
          fr: "BC.Game est centré crypto avec un support fiat limité. BitStarz accepte à la fois fiat (VISA, Mastercard, EUR) et crypto (BTC, ETH, LTC) sans friction, ce qui en fait le meilleur choix pour un joueur qui veut jongler entre les deux méthodes selon l'envie.",
          en: 'BC.Game is crypto-centric with limited fiat support. BitStarz accepts both fiat (VISA, Mastercard, EUR) and crypto (BTC, ETH, LTC) without friction, making it the best choice for a player who wants to switch between methods on demand.',
        },
        recommendedSlugs: ['bitstarz'],
      },
    ],
    whoShouldStay: {
      fr: "Si vous valorisez un catalogue gigantesque (8 000+ jeux, 60+ providers), le seuil KYC différé parmi les plus souples du marché (3 BTC cumulés), l'acceptation de 150+ cryptomonnaies et l'accès France sans VPN, BC.Game reste la référence pour un joueur crypto confirmé. Les alternatives ci-dessous valent sur un critère précis, pas comme remplacement global.",
      en: 'If you value a huge catalogue (8,000+ games, 60+ providers), one of the most lenient KYC thresholds on the market (3 BTC cumulated), acceptance of 150+ cryptocurrencies and France access without VPN, BC.Game remains the reference for an experienced crypto player. The alternatives below are worth it on a specific criterion, not as a wholesale replacement.',
    },
    faq: [
      {
        question: {
          fr: 'BC.Game ou Stake : lequel choisir en 2026 ?',
          en: 'BC.Game or Stake: which to choose in 2026?',
        },
        answer: {
          fr: "BC.Game l'emporte sur l'accès France sans VPN, le catalogue (8 000+ vs 3 500 jeux), le nombre de cryptos (150+ vs 7) et le seuil KYC (3 BTC vs 2). Stake garde l'avantage sur le support francophone 24/7 et les Stake Originals Provably Fair. Pour un résident français, BC.Game est le choix plus pratique ; pour un puriste crypto international, Stake reste le benchmark.",
          en: 'BC.Game wins on France access without VPN, catalogue (8,000+ vs 3,500 games), number of cryptos (150+ vs 7) and KYC threshold (3 BTC vs 2). Stake retains the edge on 24/7 French support and Stake Originals Provably Fair. For a French resident, BC.Game is the more practical choice; for an international crypto purist, Stake remains the benchmark.',
        },
      },
      {
        question: {
          fr: 'Puis-je combiner BC.Game et un casino fiat classique en parallèle ?',
          en: 'Can I combine BC.Game and a classic fiat casino in parallel?',
        },
        answer: {
          fr: 'Oui. Stratégie courante : BC.Game pour les sessions crypto avec KYC différé, et Crésus ou Casinozer pour les sessions en euros avec bonus structuré et support francophone. Aucune restriction CGU côté BC.Game sur la détention de comptes multiples chez différents opérateurs.',
          en: "Yes. Common strategy: BC.Game for crypto sessions with deferred KYC, and Crésus or Casinozer for euro sessions with structured bonus and French support. No restriction on BC.Game's side regarding holding multiple accounts at different operators.",
        },
      },
      {
        question: {
          fr: 'BC.Game propose-t-il un vrai cashback ou juste un rakeback ?',
          en: 'Does BC.Game offer real cashback or just rakeback?',
        },
        answer: {
          fr: "BC.Game propose du rakeback continu (pourcentage des mises retourné en temps réel) via son programme VIP progressif, plutôt qu'un cashback hebdomadaire classique. Pour un cashback instantané à 10 % sur chaque dépôt sans palier à atteindre, Wild Sultan est la référence côté offshore FR non-crypto.",
          en: 'BC.Game offers continuous rakeback (percentage of bets returned in real time) via its progressive VIP programme, rather than a classic weekly cashback. For 10% instant cashback on every deposit without tier threshold, Wild Sultan is the benchmark on the non-crypto offshore FR side.',
        },
      },
    ],
  },

  // ── BitStarz ──────────────────────────────────────────────────────────────
  {
    slug: 'bitstarz',
    whyLookElsewhere: {
      fr: 'BitStarz est le choix équilibré du segment crypto — hybride fiat/crypto, 4 000+ jeux, réputation solide depuis 2014 — mais son wager de 40× est au-dessus de notre seuil de recommandation et son interface française reste basique. Trois raisons concrètes peuvent justifier de regarder ailleurs.',
      en: 'BitStarz is the balanced choice of the crypto segment — hybrid fiat/crypto, 4,000+ games, solid reputation since 2014 — but its 40× wagering is above our recommendation threshold and its French interface stays basic. Three concrete reasons may justify looking elsewhere.',
    },
    topReasonsToSwitch: [
      {
        title: {
          fr: 'Vous voulez un wager plus bas',
          en: 'You want a lower wagering requirement',
        },
        body: {
          fr: 'Le wager de 40× sur le bonus BitStarz est au-dessus de notre seuil de recommandation (35×). Crésus (wager 35×) et Wild Sultan (wager 30×) offrent des conditions plus accessibles à montant de bonus comparable.',
          en: "BitStarz's 40× wager is above our recommendation threshold (35×). Crésus (35× wager) and Wild Sultan (30× wager) offer more accessible conditions at comparable bonus amounts.",
        },
        recommendedSlugs: ['cresus', 'wild-sultan'],
      },
      {
        title: {
          fr: 'Vous voulez une interface française de qualité',
          en: 'You want a quality French interface',
        },
        body: {
          fr: "L'interface française de BitStarz est présente mais basique — l'expérience est clairement meilleure en anglais. Pour un casino crypto avec interface et support français de qualité, Stake (chat 24/7 FR) ou Crésus (côté fiat/hybride) sont les deux références.",
          en: "BitStarz's French interface is present but basic — the experience is clearly better in English. For a crypto casino with quality French interface and support, Stake (24/7 FR chat) or Crésus (on the fiat/hybrid side) are the two benchmarks.",
        },
        recommendedSlugs: ['stake', 'cresus'],
      },
      {
        title: {
          fr: 'Vous voulez un catalogue encore plus large',
          en: 'You want an even larger catalogue',
        },
        body: {
          fr: 'Les 4 000+ jeux BitStarz restent corrects mais en dessous des leaders volume : BC.Game affiche 8 000+ titres avec 60+ providers, et Casinozer monte à 5 000+ jeux dont 340 tables live. Pour qui veut explorer les sorties récentes de tous les studios, ces deux alternatives couvrent plus largement.',
          en: "The 4,000+ BitStarz games stay correct but below the volume leaders: BC.Game lists 8,000+ titles with 60+ providers, and Casinozer reaches 5,000+ games including 340 live tables. For those who want to explore all studios' recent releases, these two alternatives cover more broadly.",
        },
        recommendedSlugs: ['bc-game', 'casinozer'],
      },
    ],
    whoShouldStay: {
      fr: "BitStarz reste l'arme la plus efficace pour un joueur qui veut le meilleur des deux mondes : hybride fiat et crypto sans friction, KYC différé jusqu'à 2 500 €, et une réputation établie depuis 2014 (distinctions AskGamblers récurrentes). Pour un joueur qui alterne dépôts carte bancaire et dépôts crypto selon l'envie, aucune autre alternative ne tient la comparaison.",
      en: 'BitStarz remains the most effective weapon for a player who wants the best of both worlds: hybrid fiat and crypto without friction, deferred KYC up to €2,500, and a reputation established since 2014 (recurring AskGamblers distinctions). For a player who alternates bank-card and crypto deposits on demand, no other alternative holds up to the comparison.',
    },
    faq: [
      {
        question: {
          fr: 'BitStarz accepte-t-il vraiment les joueurs français ?',
          en: 'Does BitStarz really accept French players?',
        },
        answer: {
          fr: "Oui, BitStarz accepte les joueurs français sans restriction géographique visible. L'inscription, le dépôt (fiat ou crypto) et le retrait fonctionnent depuis une IP française sans VPN. L'opérateur n'est pas agréé ANJ — vous restez hors du cadre réglementaire français — mais l'accès est direct.",
          en: 'Yes, BitStarz accepts French players with no visible geographic restriction. Sign-up, deposit (fiat or crypto) and withdrawal work from a French IP without VPN. The operator is not ANJ-licensed — you stay outside the French regulatory framework — but access is direct.',
        },
      },
      {
        question: {
          fr: "Le KYC différé jusqu'à 2 500 € est-il réellement appliqué ?",
          en: 'Is the deferred KYC up to €2,500 actually applied?',
        },
        answer: {
          fr: "Dans la pratique, oui. Les retraits sous 2 500 € cumulés passent sans vérification documentaire tant que le compte ne déclenche pas d'alerte AML automatique. Au-delà du seuil, BitStarz demande une pièce d'identité et un justificatif de domicile — procédure standard. Pour un seuil plus élevé (3 BTC), BC.Game est l'alternative à considérer.",
          en: 'In practice, yes. Withdrawals under €2,500 cumulated pass without documentary verification as long as the account does not trigger an automatic AML alert. Beyond the threshold, BitStarz requests an ID and proof of address — standard procedure. For a higher threshold (3 BTC), BC.Game is the alternative to consider.',
        },
      },
      {
        question: {
          fr: 'Peut-on jouer sur BitStarz en euros uniquement, sans crypto ?',
          en: 'Can you play on BitStarz in euros only, without crypto?',
        },
        answer: {
          fr: "Oui, BitStarz accepte VISA, Mastercard et le virement SEPA en euros. La particularité hybride de BitStarz permet justement de jouer sans toucher à la crypto si vous préférez. L'interface distingue clairement les deux modes à l'inscription.",
          en: "Yes, BitStarz accepts VISA, Mastercard and SEPA bank transfer in euros. BitStarz's hybrid setup is precisely designed to let you play without touching crypto if you prefer. The interface clearly distinguishes both modes at sign-up.",
        },
      },
    ],
  },

  // ── Shuffle ───────────────────────────────────────────────────────────────
  {
    slug: 'shuffle',
    whyLookElsewhere: {
      fr: 'Shuffle est un casino crypto jeune (2022) qui mise sur le rakeback continu plutôt que sur un bonus de bienvenue classique. Son approche séduit les joueurs crypto confirmés mais ne convient pas à tout le monde : catalogue encore modeste, pas de support francophone dédié, et historique public plus court que les leaders historiques du segment.',
      en: 'Shuffle is a young crypto casino (2022) that bets on continuous rakeback rather than a classic welcome bonus. Its approach appeals to experienced crypto players but does not fit everyone: still-modest catalogue, no dedicated French support, and shorter public history than historic segment leaders.',
    },
    topReasonsToSwitch: [
      {
        title: {
          fr: 'Vous voulez un catalogue plus large',
          en: 'You want a wider catalogue',
        },
        body: {
          fr: 'Shuffle propose environ 3 500 jeux, correct mais en dessous des leaders du segment crypto. BC.Game (8 000+ jeux, 60+ providers) et BitStarz (4 000+ jeux avec grands studios) offrent une sélection nettement plus fournie, notamment sur les nouveautés de Hacksaw Gaming, Nolimit City et Push Gaming.',
          en: 'Shuffle offers around 3,500 games, correct but below the segment leaders. BC.Game (8,000+ games, 60+ providers) and BitStarz (4,000+ games with major studios) offer a significantly wider selection, especially on recent releases from Hacksaw Gaming, Nolimit City and Push Gaming.',
        },
        recommendedSlugs: ['bc-game', 'bitstarz'],
      },
      {
        title: {
          fr: 'Vous voulez un historique plus long et une réputation établie',
          en: 'You want a longer track record and established reputation',
        },
        body: {
          fr: "Shuffle a été lancé en 2022 — opérateur jeune sans l'historique AskGamblers ou Trustpilot d'un BitStarz (2014) ou d'un Stake (2017). Pour un premier compte crypto sans-KYC, les leaders historiques offrent plus de visibilité sur les plaintes et les paiements effectifs.",
          en: 'Shuffle launched in 2022 — a young operator without the AskGamblers or Trustpilot history of a BitStarz (2014) or Stake (2017). For a first no-KYC crypto account, historic leaders offer more visibility on complaints and actual payments.',
        },
        recommendedSlugs: ['bitstarz', 'stake'],
      },
      {
        title: {
          fr: 'Vous voulez un support francophone dédié',
          en: 'You want dedicated French support',
        },
        body: {
          fr: "Shuffle n'a pas de support francophone dédié — l'interface et le chat sont uniquement en anglais. Pour un casino crypto avec support FR, Stake (chat 24/7 FR testé sous 2 min) reste la référence du segment, et Crésus propose l'équivalent côté fiat/hybride.",
          en: 'Shuffle has no dedicated French support — the interface and chat are English only. For a crypto casino with FR support, Stake (24/7 FR chat tested under 2 min) remains the segment reference, and Crésus offers the equivalent on the fiat/hybrid side.',
        },
        recommendedSlugs: ['stake', 'cresus'],
      },
    ],
    whoShouldStay: {
      fr: "Shuffle convient à un joueur crypto confirmé qui préfère un rakeback 10 % distribué en continu plutôt qu'un bonus de bienvenue classique à débloquer, et qui n'a pas besoin de support francophone. La licence Anjouan récente et les BC Originals (Dice, Crash) distinctifs en font une option de diversification intéressante pour qui joue déjà sur Stake ou BC.Game et veut tester un nouvel entrant crédible.",
      en: 'Shuffle suits an experienced crypto player who prefers a continuous 10% rakeback over a classic welcome bonus to unlock, and does not need French support. The recent Anjouan licence and distinctive BC Originals (Dice, Crash) make it an interesting diversification option for anyone already playing on Stake or BC.Game who wants to test a credible new entrant.',
    },
    faq: [
      {
        question: {
          fr: 'Shuffle est-il fiable malgré son lancement récent (2022) ?',
          en: 'Is Shuffle reliable despite its recent 2022 launch?',
        },
        answer: {
          fr: "Shuffle dispose d'une licence Anjouan (OFA) valide — cadre réglementaire offshore récent mais reconnu. Les retours publics sur AskGamblers et Trustpilot sont encore peu nombreux (volume de référence faible), ce qui limite la visibilité sur les paiements effectifs à grande échelle. Pour un premier compte crypto sans-KYC, BitStarz (2014) ou Stake (2017) offrent plus d'antécédent.",
          en: 'Shuffle holds a valid Anjouan (OFA) licence — recent but recognised offshore regulatory framework. Public feedback on AskGamblers and Trustpilot is still limited (small reference volume), which restricts visibility on actual large-scale payments. For a first no-KYC crypto account, BitStarz (2014) or Stake (2017) offer more track record.',
        },
      },
      {
        question: {
          fr: 'Comment fonctionne le rakeback 10 % de Shuffle ?',
          en: "How does Shuffle's 10% rakeback work?",
        },
        answer: {
          fr: "Le rakeback de 10 % est appliqué en temps réel sur chaque mise placée, crédité directement sur le solde réel sans wager à remplir. C'est l'un des rares opérateurs crypto à offrir ce format sans palier VIP préalable à atteindre. Format proche de celui de Rollbit, et nettement différent du cashback hebdomadaire variable de Lucky8.",
          en: "The 10% rakeback is applied in real time on every placed bet, credited directly to the real balance with no wagering to meet. Shuffle is one of the rare crypto operators to offer this format without a prior VIP tier to reach. Format similar to Rollbit's, and clearly different from Lucky8's variable weekly cashback.",
        },
      },
      {
        question: {
          fr: 'Puis-je combiner Shuffle et un autre casino crypto en parallèle ?',
          en: 'Can I combine Shuffle and another crypto casino in parallel?',
        },
        answer: {
          fr: 'Oui, aucune restriction CGU côté Shuffle. Stratégie courante : Shuffle pour le rakeback continu sur un volume régulier, Stake ou BC.Game pour un gros bonus occasionnel ou des Daily Races, BitStarz pour les sessions en fiat.',
          en: "Yes, no restriction on Shuffle's side. Common strategy: Shuffle for continuous rakeback on a regular volume, Stake or BC.Game for an occasional large bonus or Daily Races, BitStarz for fiat sessions.",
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
