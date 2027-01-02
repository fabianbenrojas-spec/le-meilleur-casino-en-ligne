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
      ? 'Méthodologie 2027 — comment nous testons et notons les casinos'
      : '2027 Methodology — how we test and rate casinos',
    description: isFr
      ? "7 critères pondérés, 90 jours de tests, retraits à l'argent réel sur chaque opérateur. La grille complète et reproductible de notre notation."
      : '7 weighted criteria, 90 days of testing, real-money withdrawals on each operator. Our complete and reproducible rating grid.',
    alternates: { languages: buildHreflang('/methodologie/', '/methodology/') },
  }
}

const CRITERIA_FR = [
  {
    weight: 25,
    name: 'Bonus et conditions de mise',
    description:
      'Nominal du bonus, wager appliqué (sur bonus seul ou dépôt+bonus), mise maximale pendant le wager, jeux éligibles, délai de validité. Notation plus élevée pour un wager ≤ 35× sur bonus seul, délai ≥ 30 jours, absence de clause de confiscation abusive.',
    examples: [
      'Crésus : 200 € + 100 tours, wager 35× sur bonus seul, 30 jours → noté 9/10',
      'MyStake : 1 500 € au choix, wager x60 effectif sur dépôt + bonus → noté 5/10',
    ],
  },
  {
    weight: 20,
    name: 'Délais de retrait mesurés',
    description:
      'Temps effectif entre la demande de retrait et la réception des fonds, mesuré sur minimum 3 retraits test par opérateur, sur plusieurs méthodes (carte, e-wallet, crypto). Mesure en heures, pas en promesse opérateur.',
    examples: [
      'Crésus : 3 retraits testés tous sous 24h toutes méthodes → noté 9/10',
      'Rollbit : 30 secondes sur BTC/ETH/SOL blockchain comprise → noté 10/10',
      'Tortuga : 72-96h sur CB uniquement → noté 5/10',
    ],
  },
  {
    weight: 15,
    name: 'Catalogue de jeux et RTP',
    description:
      "Volume du catalogue (nombre de jeux uniques), qualité des studios représentés (NetEnt, Pragmatic, Hacksaw, Nolimit City…), RTP moyen mesuré sur échantillon de slots populaires, présence d'un catalogue live conséquent.",
    examples: [
      'Casinozer : 5 000+ jeux + 340 tables live → noté 9/10',
      'Tortuga : 1 200 jeux, studios limités → noté 6/10',
    ],
  },
  {
    weight: 15,
    name: 'Qualité du support francophone',
    description:
      'Disponibilité horaire (24/7, 7j/7, 9h-21h…), canal (chat live > e-mail), temps de réponse moyen mesuré, qualité des réponses en français sur questions techniques pièges. Test effectué à 3 moments différents (journée, soirée, nuit).',
    examples: [
      'Lucky8 : chat FR 7j/7, temps de réponse mesuré 2 min → noté 9/10',
      'Rollbit : support anglais uniquement → noté 4/10',
    ],
  },
  {
    weight: 10,
    name: 'Programme de fidélité',
    description:
      'Structure du programme (niveaux, progression), générosité effective (cashback, points, récompenses), transparence des règles, accessibilité (automatique vs sur invitation). Notation plus élevée pour un cashback en argent réel sans wager.',
    examples: [
      'Lucky8 : cashback hebdomadaire 10 % sans wager → noté 9/10',
      "Casinozer VIP Cyber-City : cashback jusqu'à 15 % → noté 8/10",
    ],
  },
  {
    weight: 10,
    name: 'Méthodes de paiement',
    description:
      'Diversité des moyens acceptés (carte, e-wallet, crypto, PaySafeCard, Apple Pay…), plafonds et délais, frais éventuels. Notation plus élevée pour une gamme large et sans frais côté opérateur.',
    examples: [
      'Casinozer : VISA, MC, Skrill, Neteller, Apple Pay, BTC, ETH, USDT → noté 10/10',
      'Tortuga : VISA et Mastercard uniquement → noté 4/10',
    ],
  },
  {
    weight: 5,
    name: 'Conformité réglementaire et jeu responsable',
    description:
      "Validité de la licence (vérifiée sur le registre officiel), transparence sur les CGU, présence d'outils de jeu responsable (auto-exclusion, limites, accès aux structures d'aide), conformité AMLD5 sur le KYC.",
    examples: [
      'Crésus : Curaçao active, outils RG complets, AMLD5 → noté 9/10',
      'N1 Casino : MGA Malte active, audits semestriels → noté 10/10',
    ],
  },
]

const CRITERIA_EN = [
  {
    weight: 25,
    name: 'Bonus and wagering conditions',
    description:
      'Nominal bonus amount, wagering applied (on bonus only or deposit+bonus), maximum bet during wagering, eligible games, validity period. Higher rating for wager ≤ 35× on bonus only, ≥ 30 days, no abusive confiscation clause.',
    examples: [
      'Crésus: €200 + 100 spins, 35× wager on bonus only, 30 days → 9/10',
      'MyStake: €1,500 at choice, x60 effective wager on deposit + bonus → 5/10',
    ],
  },
  {
    weight: 20,
    name: 'Measured withdrawal times',
    description:
      'Effective time between withdrawal request and receipt of funds, measured on minimum 3 test withdrawals per operator, across several methods (card, e-wallet, crypto). Measurement in hours, not operator promise.',
    examples: [
      'Crésus: 3 withdrawals tested all under 24h across methods → 9/10',
      'Rollbit: 30 seconds on BTC/ETH/SOL blockchain included → 10/10',
      'Tortuga: 72-96h on CB only → 5/10',
    ],
  },
  {
    weight: 15,
    name: 'Game catalogue and RTP',
    description:
      'Catalogue volume (unique game count), quality of studios represented (NetEnt, Pragmatic, Hacksaw, Nolimit City…), average RTP measured on sample of popular slots, presence of substantial live catalogue.',
    examples: [
      'Casinozer: 5,000+ games + 340 live tables → 9/10',
      'Tortuga: 1,200 games, limited studios → 6/10',
    ],
  },
  {
    weight: 15,
    name: 'French support quality',
    description:
      'Hours of availability (24/7, 7 days, 9am-9pm…), channel (live chat > email), measured average response time, quality of French responses on technical trick questions. Test at 3 different times (day, evening, night).',
    examples: [
      'Lucky8: FR chat 7 days, measured response time 2 min → 9/10',
      'Rollbit: English-only support → 4/10',
    ],
  },
  {
    weight: 10,
    name: 'Loyalty programme',
    description:
      'Program structure (tiers, progression), effective generosity (cashback, points, rewards), transparency of rules, accessibility (automatic vs invitation). Higher rating for wager-free real-money cashback.',
    examples: [
      'Lucky8: 10% weekly cashback wager-free → 9/10',
      'Casinozer VIP Cyber-City: up to 15% cashback → 8/10',
    ],
  },
  {
    weight: 10,
    name: 'Payment methods',
    description:
      'Diversity of methods accepted (card, e-wallet, crypto, PaySafeCard, Apple Pay…), caps and delays, potential fees. Higher rating for wide range without operator-side fees.',
    examples: [
      'Casinozer: VISA, MC, Skrill, Neteller, Apple Pay, BTC, ETH, USDT → 10/10',
      'Tortuga: VISA and Mastercard only → 4/10',
    ],
  },
  {
    weight: 5,
    name: 'Regulatory compliance and responsible gambling',
    description:
      'Licence validity (verified on official registry), T&C transparency, presence of responsible gambling tools (self-exclusion, limits, access to help structures), AMLD5 compliance on KYC.',
    examples: [
      'Crésus: Curaçao active, complete RG tools, AMLD5 → 9/10',
      'N1 Casino: MGA Malta active, half-yearly audits → 10/10',
    ],
  },
]

export default async function MethodologiePage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const isFr = locale === 'fr'
  const criteria = isFr ? CRITERIA_FR : CRITERIA_EN
  const totalWeight = criteria.reduce((s, c) => s + c.weight, 0)

  return (
    <>
      <Breadcrumbs
        items={[
          { label: isFr ? 'Accueil' : 'Home', href: '/' },
          { label: isFr ? 'Méthodologie' : 'Methodology' },
        ]}
      />

      <section className="pb-2 pt-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <div className="mb-4 inline-flex items-center gap-[9px] font-mono text-[11.5px] uppercase tracking-[0.14em] text-green before:h-px before:w-[22px] before:bg-gold before:content-['']">
            {isFr ? 'Grille reproductible · 2027' : 'Reproducible grid · 2027'}
          </div>
          <h1 className="mb-[18px] font-serif text-[clamp(30px,4.2vw,46px)] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
            {isFr ? (
              <>
                Comment nous <em className="italic text-green">testons et notons</em> les casinos
              </>
            ) : (
              <>
                How we <em className="italic text-green">test and rate</em> casinos
              </>
            )}
          </h1>
          <p className="m-0 max-w-[72ch] text-[17px] leading-[1.55] text-ink-2">
            {isFr
              ? "7 critères pondérés, 90 jours de tests minimum par opérateur, retraits à l'argent réel sur plusieurs méthodes. Chaque fiche est re-testée tous les 90 jours et la date de dernier test est affichée sur chaque opérateur."
              : '7 weighted criteria, minimum 90 days of testing per operator, real-money withdrawals across several methods. Each fiche is re-tested every 90 days and the last test date is displayed on each operator.'}
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Les 7 critères pondérés' : 'The 7 weighted criteria'}
          </h2>
          <p className="mb-6 max-w-[70ch] text-[15px] leading-[1.65] text-ink-2">
            {isFr
              ? `La note finale sur 10 résulte de la moyenne pondérée des notes sur chaque critère. Les poids (total ${totalWeight} %) reflètent l'importance relative du critère pour un joueur grand public.`
              : `The final /10 score results from the weighted average of scores on each criterion. Weights (total ${totalWeight}%) reflect the relative importance of the criterion for a mainstream player.`}
          </p>
          <div className="space-y-6">
            {criteria.map((c) => (
              <div key={c.name} className="rounded-lg border border-line bg-surface p-6">
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[20px] font-semibold text-ink">{c.name}</h3>
                  <span className="bg-green/10 shrink-0 rounded-full px-3 py-1 font-mono text-[13px] font-bold text-green">
                    {c.weight}%
                  </span>
                </div>
                <p className="mb-3 text-[15px] leading-[1.6] text-ink-2">{c.description}</p>
                <ul className="m-0 list-none space-y-1 pl-0 text-[13.5px] leading-[1.55] text-ink-3">
                  {c.examples.map((ex, i) => (
                    <li key={i} className="before:mr-2 before:text-green before:content-['→']">
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr
              ? 'Le protocole de test — 90 jours, 5 phases'
              : 'The test protocol — 90 days, 5 phases'}
          </h2>
          <div className="max-w-[72ch] space-y-4 text-[15.5px] leading-[1.7] text-ink-2">
            {isFr ? (
              <>
                <p>
                  <strong className="text-ink">Phase 1 — Inscription (jour 1)</strong> : création de
                  compte complète, soumission du KYC initial, test du processus de vérification.
                  Mesure : temps total d&apos;inscription, délai de validation KYC, nombre de
                  documents demandés.
                </p>
                <p>
                  <strong className="text-ink">Phase 2 — Dépôt et jeu (jours 2 à 30)</strong> :
                  premier dépôt sur 2 méthodes différentes (généralement carte bancaire et
                  cryptomonnaie ou e-wallet). Sessions de jeu sur 3 catégories : slots (échantillon
                  de 20 titres variés), tables classiques (blackjack, roulette), live casino.
                  Activation et transformation du bonus de bienvenue pour évaluer le wager en
                  conditions réelles.
                </p>
                <p>
                  <strong className="text-ink">Phase 3 — Retraits test (jours 20 à 60)</strong> :
                  minimum 3 demandes de retrait sur des méthodes et montants différents (typiquement
                  50 €, 200 €, 500 €). Mesure du délai effectif entre demande et réception. Test du
                  comportement du reverse withdrawal.
                </p>
                <p>
                  <strong className="text-ink">
                    Phase 4 — Support et incidents (tout au long)
                  </strong>{' '}
                  : contact support sur 3 créneaux horaires (matin, soirée, nuit), sur des questions
                  techniques pièges (clause de bonus ambiguë, détail de CGU, demande de document
                  additionnel). Mesure du temps de réponse et de la qualité.
                </p>
                <p>
                  <strong className="text-ink">Phase 5 — Synthèse et notation (jour 90)</strong> :
                  agrégation des données mesurées, application de la grille de notation,
                  contre-vérification des faits cités dans la fiche, publication ou mise à jour.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong className="text-ink">Phase 1 — Registration (day 1)</strong>: complete
                  account creation, initial KYC submission, verification process test. Measurement:
                  total registration time, KYC validation delay, number of documents requested.
                </p>
                <p>
                  <strong className="text-ink">Phase 2 — Deposit and play (days 2-30)</strong>:
                  first deposit on 2 different methods (typically bank card and cryptocurrency or
                  e-wallet). Gaming sessions across 3 categories: slots (sample of 20 varied
                  titles), classic tables (blackjack, roulette), live casino. Welcome bonus
                  activation and conversion to evaluate wagering in real conditions.
                </p>
                <p>
                  <strong className="text-ink">Phase 3 — Test withdrawals (days 20-60)</strong>:
                  minimum 3 withdrawal requests on different methods and amounts (typically €50,
                  €200, €500). Effective delay measurement between request and receipt. Reverse
                  withdrawal behaviour test.
                </p>
                <p>
                  <strong className="text-ink">Phase 4 — Support and incidents (throughout)</strong>
                  : support contact across 3 time slots (morning, evening, night), on tricky
                  technical questions (ambiguous bonus clause, T&C detail, additional document
                  request). Response time and quality measurement.
                </p>
                <p>
                  <strong className="text-ink">Phase 5 — Synthesis and rating (day 90)</strong>:
                  aggregation of measured data, application of rating grid, cross-verification of
                  facts cited in the fiche, publication or update.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr
              ? 'Engagements éditoriaux et transparence'
              : 'Editorial commitments and transparency'}
          </h2>
          <div className="max-w-[72ch] space-y-4 text-[15.5px] leading-[1.7] text-ink-2">
            {isFr ? (
              <>
                <p>
                  <strong className="text-ink">Indépendance de la notation</strong> : la note sur 10
                  et le classement reposent exclusivement sur les tests à l&apos;argent réel et les
                  critères ci-dessus. Nous percevons une commission quand un joueur s&apos;inscrit
                  via nos liens, mais cela n&apos;influence ni la note ni le classement. Un
                  opérateur peut être recommandé sans être partenaire, ou partenaire et noté
                  faiblement.
                </p>
                <p>
                  <strong className="text-ink">Sourcing systématique</strong> : chaque affirmation
                  chiffrée ou factuelle est sourcée — soit via nos propres mesures (tests à
                  l&apos;argent réel, datés dans la fiche), soit via une source primaire externe
                  (registre officiel de régulateur, BOFiP pour le fiscal, documentation technique du
                  studio de jeu). Les estimations sont clairement identifiées comme telles.
                </p>
                <p>
                  <strong className="text-ink">Mises à jour et corrections</strong> : chaque fiche
                  porte sa date de dernier test (&quot;updatedAt&quot;) et sa date de prochain
                  re-test (&quot;nextRetest&quot;). Un changement significatif constaté hors cycle
                  (modification du bonus, du wager, des méthodes de paiement) déclenche une mise à
                  jour immédiate. Les erreurs signalées par les lecteurs sont corrigées sous 48h
                  ouvrées.
                </p>
                <p>
                  <strong className="text-ink">Conformité réglementaire</strong> : chaque page
                  contient les mentions obligatoires (18+, jeu responsable, numéro Joueurs Info
                  Service 09 74 75 13 13). Les liens affiliés sont signalés de façon visible. Les
                  contenus respectent les obligations ANJ et les bonnes pratiques de la profession.
                </p>
                <p>
                  <strong className="text-ink">Modèle économique transparent</strong> : le site est
                  financé par les commissions d&apos;affiliation versées par les opérateurs lorsque
                  un joueur s&apos;inscrit via nos liens. Ces commissions n&apos;impactent pas la
                  notation. Certains opérateurs présents dans notre catalogue ne sont pas
                  partenaires d&apos;affiliation — ils sont listés pour la complétude du marché.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong className="text-ink">Rating independence</strong>: the /10 score and
                  ranking rest exclusively on real-money tests and criteria above. We receive a
                  commission when a player registers via our links, but this influences neither the
                  rating nor the ranking. An operator can be recommended without being a partner, or
                  a partner and rated low.
                </p>
                <p>
                  <strong className="text-ink">Systematic sourcing</strong>: every numerical or
                  factual claim is sourced — either via our own measurements (real-money tests,
                  dated in the fiche), or via an external primary source (official regulator
                  registry, BOFiP for fiscal, game studio technical documentation). Estimates are
                  clearly identified as such.
                </p>
                <p>
                  <strong className="text-ink">Updates and corrections</strong>: each fiche carries
                  its last test date (&quot;updatedAt&quot;) and next re-test date
                  (&quot;nextRetest&quot;). A significant change noted off-cycle (bonus
                  modification, wager, payment methods) triggers immediate update. Errors reported
                  by readers are corrected within 48 business hours.
                </p>
                <p>
                  <strong className="text-ink">Regulatory compliance</strong>: each page contains
                  mandatory mentions (18+, responsible gambling, French help number 09 74 75 13 13).
                  Affiliate links are visibly signalled. Content respects ANJ obligations and
                  industry best practices.
                </p>
                <p>
                  <strong className="text-ink">Transparent business model</strong>: the site is
                  funded by affiliate commissions paid by operators when a player registers via our
                  links. These commissions do not impact the rating. Some operators in our catalogue
                  are not affiliate partners — they are listed for market completeness.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
