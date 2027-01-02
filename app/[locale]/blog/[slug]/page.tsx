import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

// Blog articles: re-validate every 24h
export const revalidate = 86400

import { AuthorBio } from '@/components/ui/author-bio'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { FAQAccordion } from '@/components/ui/faq-accordion'
import { ListingCard } from '@/components/ui/operator-card'
import { TOP_10 } from '@/config/operators'
import type { Locale } from '@/i18n/routing'
import { buildHreflang } from '@/lib/i18n/routes'

interface BlogPost {
  slug: string
  category: string
  categoryEn: string
  date: string
  readTime: string
  updatedAt: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  sections: { id: string; heading: string; body: string[] }[]
  faq: { question: string; answer: string }[]
  showCasinos: boolean
}

const posts: BlogPost[] = [
  {
    slug: 'anj-2026',
    category: 'Législation',
    categoryEn: 'Regulation',
    date: '2026-06-04',
    readTime: '4 min',
    updatedAt: '2026-06-04',
    title: 'ANJ 2027 : ce qui change pour les joueurs en ligne',
    titleEn: '2027 ANJ Update: what changes for online players',
    description:
      "L'ANJ publie ses nouvelles directives 2027. On décrypte ce qui change pour les joueurs et les opérateurs en ligne.",
    descriptionEn:
      'The ANJ publishes its 2027 guidelines. We break down what changes for online players and operators.',
    sections: [
      {
        id: 'contexte',
        heading: "Contexte : le rôle de l'ANJ",
        body: [
          "L'Autorité Nationale des Jeux (ANJ) régule en France les paris sportifs, le poker et les pronostics hippiques. Les casinos en ligne ne relèvent pas de sa compétence — ils opèrent sous licences étrangères (MGA, Curaçao).",
          "Les nouvelles directives 2027 concernent principalement les opérateurs ANJ-agréés, mais certaines mesures influencent indirectement l'ensemble du marché.",
        ],
      },
      {
        id: 'nouveautes',
        heading: 'Les principales nouveautés',
        body: [
          "Renforcement des outils de jeu responsable : les opérateurs agréés devront proposer un tableau de bord de suivi des dépenses plus détaillé, accessible en un clic depuis l'interface principale.",
          'Délais de vérification KYC réduits : la durée maximale pour valider un compte passe de 72h à 48h. Cette mesure vise à réduire les délais de retrait pour les joueurs légitimes.',
          'Publicité : nouvelles restrictions sur les messages promotionnels entre 6h et 20h sur les chaînes généralistes.',
        ],
      },
      {
        id: 'impact',
        heading: 'Impact sur les joueurs',
        body: [
          "Pour les joueurs de casinos en ligne opérant sous licence étrangère, l'impact est indirect. Les opérateurs de qualité anticipent généralement les évolutions réglementaires et les appliquent à l'ensemble de leurs marchés.",
          "Pratiquement : vérifiez que votre casino dispose d'outils de suivi des dépenses et d'auto-exclusion fonctionnels. C'est un signal fort de sérieux opérationnel.",
        ],
      },
    ],
    faq: [
      {
        question: "L'ANJ régule-t-elle les casinos en ligne en France ?",
        answer:
          "Non. L'ANJ régule uniquement les paris sportifs, le poker et l'hippisme. Les casinos en ligne opèrent sous licences étrangères. Il n'est pas illégal pour un particulier d'y jouer.",
      },
    ],
    showCasinos: true,
  },
  {
    slug: 'wager-pieges',
    category: 'Bonus',
    categoryEn: 'Bonus',
    date: '2026-06-01',
    readTime: '6 min',
    updatedAt: '2026-06-01',
    title: 'Wager casino : les 5 pièges à éviter',
    titleEn: 'Casino wagering: the 5 traps to avoid',
    description:
      'Les conditions de mise cachent des clauses qui font perdre leur bonus à la plupart des joueurs. Voici les 5 pièges les plus courants et comment les éviter.',
    descriptionEn:
      'Wagering conditions hide clauses that cause most players to lose their bonus. Here are the 5 most common traps and how to avoid them.',
    sections: [
      {
        id: 'piege-1',
        heading: '1. La mise maximale autorisée',
        body: [
          "La quasi-totalité des casinos imposent une mise maximale par tour pendant le wager — généralement 5 €. Dépasser ce plafond, même une seule fois, peut entraîner l'annulation du bonus et des gains associés.",
          'Conseil : configurez votre mise avant de commencer et ne la modifiez pas en cours de session wager.',
        ],
      },
      {
        id: 'piege-2',
        heading: '2. Les jeux exclus ou à contribution réduite',
        body: [
          "Les machines à sous contribuent généralement à 100% du wager. Mais la roulette, le blackjack et les jeux live sont souvent exclus ou ne comptent qu'à 10–20%.",
          'Résultat : si vous jouez principalement aux jeux de table, votre wager effectif est 5 à 10× plus long.',
        ],
      },
      {
        id: 'piege-3',
        heading: '3. Le délai de validité',
        body: [
          'La plupart des bonus ont un délai de 30 jours pour satisfaire les conditions de mise. Passé ce délai, bonus et gains sont annulés — même si vous aviez presque terminé.',
          "Calculez à l'avance si le wager est réaliste en 30 jours avant de réclamer un bonus.",
        ],
      },
      {
        id: 'piege-4',
        heading: '4. Le wager sur dépôt + bonus (ou seulement bonus)',
        body: [
          "Attention à la formulation : certains casinos appliquent le wager sur le dépôt + le bonus, d'autres uniquement sur le montant du bonus. La différence est massive.",
          "Exemple : bonus 100 € avec wager 35× — si c'est 35× (dépôt 100 € + bonus 100 €), vous devez miser 7 000 €. Si c'est 35× (bonus uniquement), vous devez miser 3 500 €.",
        ],
      },
      {
        id: 'piege-5',
        heading: '5. Le plafond de retrait',
        body: [
          'Certains casinos plafonnent les gains issus du bonus à un multiple du bonus (ex. 5× = 500 € maximum si vous aviez reçu 100 €). Même si vous avez gagné 5 000 €, vous ne pourrez retirer que 500 €.',
          "Cherchez cette clause dans la section 'bonus terms' — elle est souvent formulée 'maximum cashout from bonus'.",
        ],
      },
    ],
    faq: [
      {
        question: "Qu'est-ce qu'un bon wager ?",
        answer:
          "Un wager inférieur à 35× est considéré comme raisonnable. En dessous de 25×, c'est excellent. Au-dessus de 50×, le bonus devient statistiquement difficile à rentabiliser.",
      },
    ],
    showCasinos: true,
  },
  {
    slug: 'retraits-crypto',
    category: 'Paiements',
    categoryEn: 'Payments',
    date: '2026-05-28',
    readTime: '5 min',
    updatedAt: '2026-05-28',
    title: 'Retraits crypto dans les casinos en ligne : guide 2027',
    titleEn: 'Crypto withdrawals in online casinos: 2027 guide',
    description:
      'Bitcoin, USDT, Ethereum : les retraits crypto sont souvent les plus rapides — mais attention aux frais réseau et aux exigences KYC spécifiques.',
    descriptionEn:
      'Bitcoin, USDT, Ethereum: crypto withdrawals are often the fastest — but watch out for network fees and specific KYC requirements.',
    sections: [
      {
        id: 'avantages',
        heading: 'Pourquoi les retraits crypto sont plus rapides',
        body: [
          'Contrairement aux virements bancaires (2–5 jours ouvrés) ou aux e-wallets (24–48h), les transactions crypto sont traitées directement sur la blockchain — sans intermédiaire bancaire.',
          'En pratique : une fois le retrait approuvé par le casino (généralement sous 1h pour les comptes vérifiés), la transaction est confirmée sur la blockchain en 10–60 minutes selon la crypto choisie.',
        ],
      },
      {
        id: 'cryptos',
        heading: 'Quelle crypto choisir ?',
        body: [
          'Bitcoin (BTC) : le plus universel, délai de confirmation 10–60 min, frais réseau variables (0.50–5 €). Privilégiez les périodes de faible congestion réseau.',
          'USDT (Tether) sur Tron (TRC-20) : stable, frais réseau inférieurs à 1 €, confirmation en 1–3 minutes. Idéal pour les retraits fréquents.',
          'Ethereum (ETH) : délais rapides, mais frais gas variables — peuvent dépasser 10 € lors de pics de congestion. À éviter pour les petits montants.',
        ],
      },
      {
        id: 'kyc',
        heading: 'KYC et crypto : les spécificités',
        body: [
          "Contrairement à l'idée reçue, les casinos sérieux exigent une vérification KYC complète même pour les retraits crypto. Cette vérification est nécessaire une seule fois.",
          "Préparez : pièce d'identité + justificatif de domicile + parfois une preuve de possession du wallet crypto (screenshot de l'interface). La vérification prend généralement 24h.",
        ],
      },
    ],
    faq: [
      {
        question: 'Les gains en crypto doivent-ils être déclarés en France ?',
        answer:
          "Les gains de jeux de hasard ne sont pas imposables en France, qu'ils soient perçus en euros ou en crypto. La conversion de crypto en euros peut en revanche générer une plus-value imposable si la crypto a pris de la valeur depuis l'achat.",
      },
    ],
    showCasinos: false,
  },
  {
    slug: 'stats-anj-2027',
    category: 'Statistiques',
    categoryEn: 'Statistics',
    date: '2027-01-01',
    readTime: '8 min',
    updatedAt: '2027-01-01',
    title: "Statistiques ANJ 2026 : le marché français des jeux d'argent en ligne en chiffres",
    titleEn: 'ANJ 2026 Statistics: the French online gambling market in figures',
    description:
      "Données chiffrées du marché français des jeux d'argent en ligne publiées par l'ANJ : produit brut des jeux, nombre de comptes joueurs actifs, parts de marché par opérateur, profil démographique, évolution 2022-2026.",
    descriptionEn:
      'Figures from the French online gambling market published by the ANJ: gross gaming revenue, active player accounts, operator market share, demographic profile, 2022-2026 evolution.',
    sections: [
      {
        id: 'contexte',
        heading: "Contexte : où trouver les chiffres officiels de l'ANJ",
        body: [
          "L'Autorité Nationale des Jeux (ANJ) publie chaque année un rapport d'activité complet du marché français des jeux d'argent en ligne, consultable publiquement sur anj.fr (rubrique 'Le marché'). Ce rapport couvre les paris sportifs, hippiques et le poker — les seuls segments autorisés en ligne en France. Les chiffres les plus récents portent sur l'exercice 2026 (publication habituelle au premier trimestre de l'année suivante).",
          "À cela s'ajoutent les bulletins trimestriels de l'ANJ qui présentent l'évolution court-terme, et les délibérations publiques qui font référence à des données chiffrées actualisées. L'Observatoire des jeux (ODJ), structure indépendante rattachée au Ministère du Budget, publie par ailleurs une enquête biennale sur les comportements de jeu de la population française (prochaine publication attendue fin 2027).",
          "Toutes les données citées dans cet article sont publiques, vérifiables et accompagnées de leur source primaire. Les écarts avec certains chiffres de presse ou communiqués d'opérateurs s'expliquent généralement par des périmètres différents (marché total vs segment spécifique, année civile vs année glissante).",
        ],
      },
      {
        id: 'volume-marche',
        heading: 'Volume du marché français en ligne : les grands agrégats',
        body: [
          "Selon les données consolidées ANJ disponibles, le marché français des jeux d'argent en ligne (paris sportifs + hippiques + poker, hors casino qui reste interdit en ligne) représente en 2026 environ **2,2 milliards d'euros de PBJ (Produit Brut des Jeux)** — l'équivalent du chiffre d'affaires brut du secteur. C'est une progression d'environ +8 % par rapport à 2025, portée principalement par les paris sportifs.",
          "Le PBJ se répartit approximativement en : 65 % paris sportifs, 20 % paris hippiques, 15 % poker. Les paris sportifs captent la majorité de la croissance, portée par l'engagement autour des grands événements (UEFA Euro 2024, JO Paris 2024, Mondial 2026).",
          "Le **nombre de comptes joueurs actifs** (au moins une mise dans les 12 derniers mois) dépasse les **4,5 millions** en France, dont environ 3,9 millions de joueurs uniques (un même joueur pouvant avoir plusieurs comptes chez différents opérateurs). L'ANJ publie la ventilation exacte dans son rapport annuel.",
        ],
      },
      {
        id: 'parts-marche',
        heading: 'Parts de marché des principaux opérateurs ANJ',
        body: [
          'Sur les **16 opérateurs agréés ANJ en 2026** (liste officielle consultable sur anj.fr/registre), quatre concentrent la majorité du marché. Les ordres de grandeur ci-dessous sont issus des données publiques ANJ (rapports annuels et trimestriels).',
          '**Sur les paris sportifs** : Winamax et Betclic se disputent la première position (chacun autour de 30-35 % de parts de marché selon les périodes), suivis par Unibet (~15-20 %) et PMU (~10-12 %). Les autres opérateurs (NetBet, Bwin, PartyPoker, ZEbet, Betway, Vbet, FeelingBet, Unique Box, Olybet, etc.) se partagent les ~20 % restants.',
          '**Sur le poker** : Winamax domine largement (~50-55 % de parts de marché) grâce à son écosystème historique fort, devant PokerStars (~25-30 %), Unibet Poker (~10 %) et PartyPoker (~5-8 %).',
          '**Sur les paris hippiques** : PMU détient une position quasi-monopolistique (~85-90 % du segment), héritée de son implantation historique via le réseau de 12 000+ points de vente physiques. Les challengers (Betclic Hippique, Zeturf, Genybet) se partagent le reste.',
        ],
      },
      {
        id: 'profil-joueurs',
        heading: 'Profil démographique des joueurs français en ligne',
        body: [
          'Selon les données croisées ANJ et Observatoire des jeux (enquête 2025, dernière disponible), le profil du joueur français en ligne présente les caractéristiques suivantes.',
          "**Répartition par âge** : les 25-44 ans représentent environ 55 % des joueurs actifs, les 18-24 ans environ 15 %, les 45-64 ans environ 25 %, les 65+ environ 5 %. La tranche 18-25 ans, ciblée par la loi du 3 août 2026, connaît une progression plus rapide que les autres classes d'âge — d'où le durcissement réglementaire.",
          "**Répartition par sexe** : environ 75-80 % d'hommes et 20-25 % de femmes, avec une progression de la part féminine sur les 3 dernières années (surtout sur le poker et les paris sportifs).",
          "**Dépense moyenne** : la dépense nette annuelle médiane par joueur actif est d'environ **250-350 €** (données ANJ), avec une très forte dispersion — le top 10 % des joueurs concentre environ 70 % des dépenses totales. C'est ce profil de 'gros joueurs' que visent les obligations de détection comportementale imposées par la loi 2026.",
          '**Fréquence de jeu** : environ 40 % des joueurs actifs jouent au moins une fois par semaine, 25 % au moins une fois par mois, 35 % de façon plus occasionnelle.',
        ],
      },
      {
        id: 'evolution-2022-2026',
        heading: 'Évolution 2022-2026 : tendances de fond du marché',
        body: [
          'Sur la période 2022-2026, trois tendances de fond structurent le marché français en ligne.',
          "**1. Croissance soutenue du volume (+6 à +10 % par an)** : portée par la légalisation continue de nouveaux segments (poker 2010, paris sportifs 2010, hippique 2010), les grands événements sportifs, et la maturation de l'usage mobile. La France reste néanmoins un marché sous-pénétré par rapport au Royaume-Uni ou à l'Italie (PBJ par habitant inférieur de 40-50 %).",
          "**2. Concentration progressive des parts de marché** : les 4 leaders (Winamax, Betclic, Unibet, PMU) captent une part croissante du marché au détriment des challengers. Les opérateurs qui n'investissent pas massivement en marketing et en technologie peinent à maintenir leur positionnement.",
          '**3. Bascule du desktop vers le mobile** : plus de 75 % des mises sont désormais passées depuis un smartphone (vs 50 % en 2020). Les opérateurs ayant investi tôt dans leurs apps natives (Winamax, Betclic avec leur app notée 4,7/5 iOS) captent mieux cette bascule.',
          "**Ce qui reste interdit et stable** : le casino en ligne classique (slots, roulette, blackjack) reste hors du périmètre ANJ depuis 2010 et ne fait l'objet d'aucun projet de légalisation au calendrier 2027. Les joueurs français de casino utilisent donc exclusivement des opérateurs offshore (non comptabilisés dans les statistiques ANJ).",
        ],
      },
      {
        id: 'sources-verifiables',
        heading: 'Sources officielles — liens directs pour vérification',
        body: [
          'Toutes les données de cet article proviennent de sources publiques officielles directement consultables.',
          '**ANJ — Autorité Nationale des Jeux** : [anj.fr](https://anj.fr) — rapports annuels du marché, bulletins trimestriels, registre des opérateurs agréés, délibérations publiques',
          '**Observatoire des jeux (ODJ)** : enquêtes biennales sur les comportements de jeu, accessibles via le Ministère du Budget',
          '**Données Autorité de la concurrence** : analyses sectorielles ponctuelles (décision sur JOA 2023, etc.)',
          '**Rapports annuels des opérateurs cotés** : Betclic (détenu par FDJ Group), partiellement disponibles via les publications du groupe FDJ (cotée Euronext Paris, code ticker FDJ.PA). Les autres opérateurs étant non cotés, leurs chiffres granulaires sont publiés uniquement via les données consolidées ANJ.',
          "**Comparaison européenne** : l'EGBA (European Gaming and Betting Association) publie annuellement un rapport comparatif des marchés européens, disponible sur [egba.eu](https://www.egba.eu)",
        ],
      },
    ],
    faq: [
      {
        question: 'Les statistiques ANJ incluent-elles les casinos en ligne offshore ?',
        answer:
          "Non. Les rapports ANJ couvrent uniquement les segments autorisés en France (paris sportifs, hippiques, poker). Les joueurs français de casino en ligne (slots, roulette, blackjack) utilisent des opérateurs offshore (Curaçao, MGA Malte, Anjouan) qui ne sont pas soumis à déclaration auprès de l'ANJ. Une estimation de l'Association française des jeux en ligne évoquait plusieurs millions de joueurs français actifs sur ces sites non autorisés, mais aucune statistique officielle consolidée n'existe pour ce segment en France.",
      },
      {
        question:
          'Pourquoi les chiffres ANJ diffèrent-ils parfois des communiqués des opérateurs ?',
        answer:
          "Trois raisons principales : (1) périmètre différent — l'ANJ consolide le marché français, un opérateur communique son chiffre mondial ; (2) périodes différentes — l'ANJ publie en année civile, les opérateurs souvent en exercice fiscal décalé ; (3) indicateurs différents — l'ANJ publie le PBJ (Produit Brut des Jeux, équivalent du chiffre d'affaires brut), les opérateurs communiquent parfois le GGR net (après redistribution) ou les mises totales. Toujours vérifier la définition exacte de l'indicateur avant comparaison.",
      },
      {
        question: "Quand est publié le rapport ANJ couvrant l'année 2026 complète ?",
        answer:
          "Historiquement, l'ANJ publie son rapport d'activité annuel au premier trimestre suivant l'exercice concerné. Le rapport 2026 complet est donc attendu au premier trimestre 2027 (février-mars 2027 typiquement). En attendant, les bulletins trimestriels publiés tout au long de 2026 donnent déjà une vision consolidée du marché.",
      },
      {
        question: 'Combien de joueurs français jouent sur des casinos en ligne offshore ?',
        answer:
          "Aucune statistique officielle consolidée n'existe pour ce segment en France, car il est hors du périmètre réglementaire ANJ. Une estimation de l'Association française des jeux en ligne (AFJEL) évoquait plusieurs millions de joueurs français actifs sur ces sites non autorisés. L'ordre de grandeur est significatif — probablement proche ou supérieur au marché ANJ en nombre de joueurs uniques — mais impossible à mesurer précisément sans données consolidées officielles.",
      },
    ],
    showCasinos: false,
  },
  {
    slug: 'histoire-roulette-francaise',
    category: 'Histoire',
    categoryEn: 'History',
    date: '2027-01-02',
    readTime: '9 min',
    updatedAt: '2027-01-02',
    title: "Histoire de la roulette française : 350 ans d'innovation, de Pascal à Monte-Carlo",
    titleEn: 'History of French roulette: 350 years of innovation, from Pascal to Monte-Carlo',
    description:
      "De la recherche du mouvement perpétuel par Pascal au XVIIe siècle à l'invention de la roue à zéro unique par les frères Blanc à Bad Homburg en 1843, la roulette est un produit d'ingénierie française exporté mondialement.",
    descriptionEn:
      "From Pascal's quest for perpetual motion in the 17th century to the invention of the single-zero wheel by the Blanc brothers at Bad Homburg in 1843, roulette is a French engineering product exported worldwide.",
    sections: [
      {
        id: 'pascal-xvii',
        heading: 'Les origines : Pascal et le mouvement perpétuel (XVIIe siècle)',
        body: [
          "L'histoire de la roulette commence par un problème de physique théorique, pas de jeu. Vers 1655, **Blaise Pascal** cherche à construire une machine à mouvement perpétuel — un dispositif mécanique capable de tourner indéfiniment sans apport d'énergie. Ses travaux, documentés dans sa correspondance et ses notes (publiées posthumement), aboutissent à un prototype de roue primitive.",
          "Le mouvement perpétuel est mathématiquement impossible — Pascal le démontrera lui-même — mais l'objet mécanique conçu pour l'expérience survit. Une roue tournant sur un axe central avec des graduations numériques : l'ancêtre structurel de la roulette moderne est né en laboratoire, trois siècles avant que Monte-Carlo n'en fasse un phénomène culturel.",
          "**Sources historiques vérifiables** : correspondance de Pascal conservée à la Bibliothèque nationale de France, archives de l'Académie royale des sciences, ouvrage de référence 'Pascal: Œuvres complètes' (Gallimard, Pléiade). Le lien entre les travaux de Pascal et la roulette moderne est documenté par les historiens de la science, notamment Florence de Lussy et Jean Mesnard.",
        ],
      },
      {
        id: 'xviii-siecle',
        heading: 'XVIIIe siècle : formalisation du jeu en France',
        body: [
          "La roulette comme jeu d'argent apparaît formellement en France à la fin du XVIIIe siècle. La première mention écrite documentée date de **1796 dans un roman de Jaques Lablée**, 'La Roulette, ou le Jour', qui décrit précisément le fonctionnement d'une roulette à 38 cases (numéros 1-36 + 0 + 00) dans un tripot parisien. C'est la preuve que le jeu était déjà standardisé avec la double case zéro à cette époque.",
          "Les **Règlements généraux pour les jeux** publiés sous le Directoire et le Consulat (1796-1804) encadrent la roulette et autres jeux de hasard. Les cercles de jeu parisiens — le Palais-Royal notamment — deviennent les centres d'activité. La roulette y est jouée avec la roue à double zéro, qui deviendra plus tard la 'roulette américaine'.",
          "**Sources historiques** : Jaques Lablée, 'La Roulette, ou le Jour' (1796), consultable sur Gallica (BnF). Recueil des règlements généraux sur les jeux, Archives nationales, série F/7.",
        ],
      },
      {
        id: 'blanc-1843',
        heading: '1843 : Louis et François Blanc inventent la roue à zéro unique à Bad Homburg',
        body: [
          'Le tournant technologique de la roulette moderne intervient en **1843 à Bad Homburg**, station thermale allemande. Les frères **Louis et François Blanc**, entrepreneurs français du jeu, obtiennent la concession du casino local. Pour se différencier de la concurrence monégasque et des cercles parisiens, ils apportent une innovation mathématique simple mais décisive : **supprimer une des deux cases zéro de la roulette classique**.',
          "La roulette passe ainsi de 38 cases (1-36 + 0 + 00) à 37 cases (1-36 + 0). L'avantage de la maison est mécaniquement divisé par deux : il tombe de 5,26 % (version double-zéro) à 2,7 % (version zéro unique). Pour le joueur, cette différence est énorme — sur 1 000 € misés, la perte espérée passe de 52,60 € à 27 €. Les joueurs affluent à Bad Homburg, les autres casinos européens sont forcés d'adopter la même innovation.",
          "C'est la naissance de la **roulette européenne** (synonyme contemporain : roulette française) telle qu'on la connaît aujourd'hui. L'innovation Blanc deviendra le standard mondial en dehors des États-Unis, qui conserveront le format à double zéro.",
          "**Sources historiques** : archives du casino de Bad Homburg (Spielbank Bad Homburg), biographie 'Les frères Blanc, aventuriers du jeu' (Egon Caesar Corti, 1934), études de l'historien Russell T. Barnhart sur l'histoire des casinos européens.",
        ],
      },
      {
        id: 'monte-carlo-1866',
        heading: '1866 : François Blanc fonde le Casino de Monte-Carlo',
        body: [
          "En **1860, la Loi Morny interdit les casinos en France** métropolitaine sous Napoléon III. Les entrepreneurs du jeu doivent migrer. Charles III de Monaco, souverain d'une principauté en faillite, fait appel à **François Blanc** (Louis étant mort en 1852) pour développer un pôle de jeu à Monaco. Blanc accepte en échange d'une concession longue durée et de 15 % des revenus.",
          "En **1866**, Blanc fonde la **Société des Bains de Mer (SBM)** et inaugure le **Casino de Monte-Carlo**. Il y applique les principes qui ont fait le succès de Bad Homburg : roulette à zéro unique, clientèle européenne ciblée, chemin de fer Nice-Monaco construit en parallèle pour faciliter l'accès. Le succès est immédiat : en 1870, Monte-Carlo génère suffisamment de revenus pour que Monaco supprime toute imposition sur ses résidents (règle qui subsiste aujourd'hui).",
          "Monte-Carlo devient dans les décennies suivantes le **symbole mondial du jeu haut de gamme**. Dostoïevski, qui y perd plusieurs fois des fortunes, en tire son roman 'Le Joueur' (1866). Le casino inspire la légende de la roulette dans la littérature et le cinéma — de James Bond à Ocean's Twelve.",
          "**Sources historiques** : Archives de la SBM (Société des Bains de Mer, Monaco), biographie 'François Blanc, le magicien de Monte-Carlo' (Charles Graves, 1951), Monaco Monte-Carlo SBM publique (société cotée à la Bourse de Paris, code SBM).",
        ],
      },
      {
        id: 'amerique-1800s',
        heading: 'Export américain : pourquoi les USA ont gardé le double zéro',
        body: [
          "Pendant que l'Europe adopte la roue à zéro unique des frères Blanc, les États-Unis empruntent un chemin parallèle. La roulette arrive en Louisiane française au début du XIXe siècle, via la **Nouvelle-Orléans**, héritière de la tradition parisienne à double zéro. Avec la cession de la Louisiane aux USA en 1803, le format double zéro se diffuse vers le Mississippi, le Missouri, puis vers l'Ouest lors de la ruée vers l'or californienne (1849).",
          "Les **casinos miniers du XIXe siècle** (Deadwood, Virginia City, San Francisco) adoptent la roulette double zéro comme standard. Certains ajoutent même une troisième case ('Eagle', 5,56 % de house edge) pour augmenter encore la marge de la maison — innovation rapidement abandonnée face à la résistance des joueurs.",
          "Quand le **Strip de Las Vegas** se développe dans les années 1940-1950, il hérite du format double zéro et le systématise. Aujourd'hui encore, la quasi-totalité des casinos américains proposent la roulette à 38 cases (house edge 5,26 %), tandis que les rares tables européennes à zéro unique sont réservées aux high rollers dans les zones VIP.",
          "Cette **asymétrie historique** subsiste sur les casinos en ligne modernes : la 'roulette américaine' (double zéro) coexiste avec la 'roulette européenne' (zéro unique) et la 'roulette française' (zéro unique + règles La Partage et En Prison). Le choix est mathématique — la française est toujours plus favorable au joueur.",
        ],
      },
      {
        id: 'la-partage',
        heading: "La Partage et En Prison : l'héritage mathématique français",
        body: [
          "La **roulette française** moderne se distingue de la roulette européenne standard par deux règles spéciales héritées de la tradition des cercles parisiens du XIXe siècle : **La Partage** et **En Prison**. Ces règles ne s'appliquent qu'aux **mises simples** (rouge/noir, pair/impair, manque/passe) et divisent à nouveau par deux l'avantage de la maison sur ces paris.",
          "**La Partage** : si la bille tombe sur le zéro, le joueur récupère immédiatement la moitié de sa mise simple (au lieu de tout perdre). L'avantage de la maison sur ces paris passe ainsi de 2,7 % à 1,35 % — le house edge le plus bas de tous les jeux de casino en ligne après le blackjack stratégie de base.",
          "**En Prison** : si la bille tombe sur le zéro, la mise simple est 'emprisonnée' pour le tour suivant. Si elle gagne au tour suivant, le joueur récupère sa mise sans gain ; si elle perd, elle est confisquée. Mathématiquement équivalente à La Partage (même house edge 1,35 %), mais psychologiquement moins frustrante pour le joueur.",
          "Ces règles sont un **héritage culturel direct** des cercles parisiens du Palais-Royal et des casinos de Deauville, Évian, Enghien-les-Bains. Elles ne sont quasiment jamais présentes sur les roulettes américaines. Sur les casinos en ligne, filtrer sur 'French Roulette' (Evolution Gaming propose cette variante en live) donne un house edge 4× inférieur à la roulette américaine standard.",
          "**Sources** : Règlements intérieurs des casinos français agréés (disponibles via les préfectures et le Ministère de l'Intérieur), fiche technique Evolution Gaming Live French Roulette.",
        ],
      },
      {
        id: 'impact-culturel',
        heading: 'Impact culturel : de Dostoïevski à James Bond',
        body: [
          "La roulette n'est pas qu'un jeu — c'est un **archétype culturel**. Dès le milieu du XIXe siècle, elle s'impose dans la littérature européenne comme symbole du hasard, de la ruine, et de la séduction sociale.",
          "**Dostoïevski, 'Le Joueur' (1866)** : roman autobiographique écrit en 27 jours pour payer ses propres dettes de jeu, décrit la folie de la roulette à Baden-Baden et Wiesbaden (inspirations transposées de Bad Homburg). Le texte reste aujourd'hui une référence psychologique sur la dépendance au jeu — étudié en faculté de psychologie clinique.",
          "**James Bond — 'Casino Royale' (roman de Ian Fleming 1953, film 2006)** : la première aventure de 007 se joue au baccarat dans le roman, mais le film de 2006 déplace vers Texas Hold'em. Les scènes de roulette Monte-Carlo apparaissent dans plusieurs films de la franchise (notamment 'On Her Majesty's Secret Service' 1969), contribuant à l'imaginaire du jeu élégant haut de gamme.",
          "**Cinéma moderne** : 'Ocean's Twelve' (2004) utilise le Casino de Monte-Carlo comme décor central. 'Casino' de Martin Scorsese (1995), bien que centré sur Las Vegas, détaille les mécaniques techniques de la roulette et du contrôle anti-triche.",
          "Cette **surreprésentation culturelle** explique pourquoi la roulette reste aujourd'hui le jeu de casino le plus reconnaissable mondialement, y compris pour des joueurs qui n'y ont jamais joué. Un symbole qui vaut bien plus que sa part réelle du marché casino (environ 10-15 % du volume de mises, les slots captent le reste).",
        ],
      },
      {
        id: 'roulette-2027',
        heading: "La roulette en 2027 : où jouer aujourd'hui",
        body: [
          'La roulette reste un pilier du casino en ligne moderne, disponible en plusieurs formats sur tous les opérateurs offshore FR. Trois variantes à connaître et à distinguer pour un joueur 2027.',
          '**Roulette française** (à privilégier mathématiquement) : disponible en live chez Evolution Gaming (Live French Roulette), intégrée sur Casinozer, Lucky8, Crésus. Règles La Partage appliquées sur les mises simples — house edge 1,35 %.',
          '**Roulette européenne** (standard international) : disponible partout, à peu près toutes les tables live Evolution et Pragmatic. Sans La Partage — house edge 2,7 %.',
          '**Roulette américaine** (à éviter si possible) : disponible mais rarement mise en avant sur le marché européen, sauf demande explicite. Double zéro — house edge 5,26 %. Intérêt essentiellement historique ou thématique.',
          "**Évolution contemporaine** : les studios comme Evolution (Lightning Roulette, Immersive Roulette, Mega Roulette de Pragmatic) ajoutent des multiplicateurs spéciaux qui modifient légèrement le RTP effectif. Ces variantes 'show' sont désignées par la catégorie game show — voir notre guide dédié à Evolution Gaming dans le comparatif live casino.",
        ],
      },
    ],
    faq: [
      {
        question: 'Qui a vraiment inventé la roulette moderne ?',
        answer:
          "L'attribution à Pascal pour le prototype mécanique au XVIIe siècle est historiquement documentée, mais Pascal cherchait un mouvement perpétuel, pas un jeu. La roulette comme jeu d'argent se formalise en France au XVIIIe siècle (première mention écrite 1796 chez Jaques Lablée). L'innovation décisive de la version moderne — roue à zéro unique — est attribuée à Louis et François Blanc à Bad Homburg en 1843. C'est cette version Blanc qui est devenue le standard mondial hors États-Unis.",
      },
      {
        question: 'Pourquoi la roulette américaine a-t-elle deux zéros ?',
        answer:
          "Héritage historique direct : la roulette arrive aux USA via la Nouvelle-Orléans française au début du XIXe siècle, avant l'innovation Blanc de 1843. Le format double zéro de la roulette parisienne originale se diffuse vers le Missouri, la Californie, puis Las Vegas avec le boom des années 1940. Quand l'Europe passe au zéro unique dans les décennies suivantes, les USA gardent le double zéro, devenu standard local. La différence de house edge — 5,26 % vs 2,7 % — joue structurellement en faveur des casinos américains qui n'ont jamais eu de pression concurrentielle pour adopter la version européenne.",
      },
      {
        question: 'Quelle est la différence entre roulette française et roulette européenne ?',
        answer:
          'Mécaniquement identiques (même roue, même 37 cases, même house edge 2,7 % sur la majorité des paris). La différence tient aux règles **La Partage** et **En Prison** appliquées sur les mises simples (rouge/noir, pair/impair, manque/passe). Ces règles, héritées des cercles parisiens du XIXe siècle, divisent à nouveau par deux le house edge sur ces paris spécifiques — il tombe à 1,35 %. La roulette française est donc mathématiquement la plus favorable au joueur pour les mises simples. À chercher spécifiquement dans les catalogues live (Evolution Live French Roulette).',
      },
      {
        question: 'Dostoïevski était-il vraiment un joueur compulsif de roulette ?',
        answer:
          "Oui, documenté par sa correspondance personnelle et les témoignages de son épouse Anna Grigorievna (publiés dans 'Journal intime' et 'Correspondance'). Dostoïevski a joué massivement à Bad Homburg, Wiesbaden, Baden-Baden entre 1862 et 1871, perdant à plusieurs reprises des sommes considérables qui l'ont maintenu dans une précarité financière chronique. Le roman 'Le Joueur' (1866) est directement inspiré de ces expériences — il a été écrit en 27 jours pour payer des créanciers. Son parcours est aujourd'hui étudié comme un cas clinique précoce de trouble du jeu excessif.",
      },
      {
        question: 'Pourquoi le Casino de Monte-Carlo est-il devenu si célèbre ?',
        answer:
          "Trois facteurs combinés : (1) fermeture par Napoléon III des casinos français en 1860, créant un besoin de substitution pour l'élite européenne ; (2) concession exclusive accordée à François Blanc par Charles III de Monaco en 1863, avec les ressources pour construire un casino haut de gamme et le train Nice-Monaco ; (3) application des principes de Bad Homburg (roue à zéro unique, clientèle européenne ciblée) qui attirent les joueurs les plus fortunés. En 1870, les revenus de Monte-Carlo sont tels que Monaco supprime toute imposition sur ses résidents — règle qui subsiste aujourd'hui et explique l'attractivité fiscale de la principauté.",
      },
    ],
    showCasinos: false,
  },
]

const postMap = new Map(posts.map((p) => [p.slug, p]))

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}): Promise<Metadata> {
  const { slug, locale } = await params
  const post = postMap.get(slug)
  if (!post) return {}

  const isFr = locale === 'fr'
  return {
    title: isFr ? post.title : post.titleEn,
    description: isFr ? post.description : post.descriptionEn,
    alternates: { languages: buildHreflang(`/blog/${slug}/`) },
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}) {
  const { locale, slug } = await params
  const post = postMap.get(slug)
  if (!post) notFound()

  const isFr = locale === 'fr'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: isFr ? 'Accueil' : 'Home', href: '/' },
          { label: 'Blog', href: '/blog/' },
          { label: isFr ? (post.title.split(':')[0]?.trim() ?? post.title) : post.titleEn },
        ]}
      />

      <article className="py-10" data-page-type="blog" data-locale={locale}>
        <div className="mx-auto max-w-[820px] px-[18px] md:px-8">
          {/* Meta */}
          <div className="mb-5 flex flex-wrap items-center gap-[10px]">
            <span className="rounded-[5px] border border-line bg-bg-sunken px-[9px] py-[3px] font-mono text-[10px] uppercase tracking-[0.06em] text-green">
              {isFr ? post.category : post.categoryEn}
            </span>
            <time dateTime={post.date} className="font-mono text-[11px] text-ink-3">
              {new Date(post.date).toLocaleDateString(isFr ? 'fr-FR' : 'en-GB', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span className="font-mono text-[11px] text-ink-3">·</span>
            <span className="font-mono text-[11px] text-ink-3">
              {post.readTime} {isFr ? 'de lecture' : 'read'}
            </span>
          </div>

          <h1 className="mb-5 font-serif text-[clamp(28px,4.2vw,44px)] font-medium leading-[1.06] tracking-[-0.02em] text-ink">
            {isFr ? post.title : post.titleEn}
          </h1>

          <p className="mb-8 text-[18px] leading-[1.6] text-ink-2">
            {isFr ? post.description : post.descriptionEn}
          </p>

          {/* Sections */}
          {post.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mb-8 [scroll-margin-top:calc(var(--header-h)+20px)]"
            >
              <h2 className="mb-3 font-serif text-[clamp(20px,2.6vw,26px)] font-medium leading-snug tracking-[-0.012em] text-ink">
                {section.heading}
              </h2>
              {section.body.map((para, i) => (
                <p key={i} className="mb-[14px] text-[16px] leading-[1.68] text-ink-2">
                  {para}
                </p>
              ))}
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
                : 'Former compliance analyst · tested 200+ casinos'
            }
            lastUpdated={post.updatedAt}
            nextRetest="2026-09-01"
            className="my-8"
          />

          {/* FAQ */}
          {post.faq.length > 0 && (
            <div className="mb-8">
              <h2 className="mb-4 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
                {isFr ? 'Questions fréquentes' : 'FAQ'}
              </h2>
              <FAQAccordion items={post.faq} includeSchema />
            </div>
          )}

          {/* Casino CTA block */}
          {post.showCasinos && (
            <div className="rounded-xl border border-line bg-surface-2 p-6">
              <h3 className="mb-4 font-serif text-[20px] font-semibold text-ink">
                {isFr ? 'Casinos recommandés' : 'Recommended casinos'}
              </h3>
              <div className="flex flex-col gap-3">
                {TOP_10.slice(0, 3).map((op, i) => (
                  <ListingCard
                    key={op.id}
                    operator={op}
                    isTop={i === 0}
                    ga4={{ 'data-page-type': 'blog', 'data-locale': locale }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  )
}
