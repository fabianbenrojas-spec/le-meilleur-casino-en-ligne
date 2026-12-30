import type { Metadata } from 'next'
export const revalidate = 3600

import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { CTAButton } from '@/components/ui/cta-button'
import { ScorePill } from '@/components/ui/score-pill'
import { TOP_10, operatorBySlug } from '@/config/operators'
import { versusMatchups } from '@/config/versus-content'
import type { Locale } from '@/i18n/routing'
import { buildHreflang } from '@/lib/i18n/routes'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return {
    title:
      locale === 'fr'
        ? 'Comparatifs de casinos en ligne — classements, versus & tops (2026)'
        : 'Online Casino Comparisons — Rankings, Versus & Tops (2026)',
    description:
      locale === 'fr'
        ? "Top 10, versus casino vs casino, alternatives et comparatifs thématiques. Testés à l'argent réel."
        : 'Top 10, casino vs casino, alternatives and themed comparisons. Tested with real money.',
    alternates: { languages: buildHreflang('/comparatifs/', '/comparisons/') },
  }
}

export default async function ComparatifsHubPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const isFr = locale === 'fr'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: isFr ? 'Accueil' : 'Home', href: '/' },
          { label: isFr ? 'Comparatifs' : 'Comparisons' },
        ]}
      />

      <section className="pb-2 pt-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <div className="mb-4 inline-flex items-center gap-[9px] font-mono text-[11.5px] uppercase tracking-[0.14em] text-green before:h-px before:w-[22px] before:bg-gold before:content-['']">
            {isFr ? 'Comparatifs 2026' : 'Comparisons 2026'}
          </div>
          <h1 className="mb-[18px] font-serif text-[clamp(30px,4.2vw,46px)] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
            {isFr ? (
              <>
                Comparez les <em className="italic text-green">casinos en ligne</em>
              </>
            ) : (
              <>
                Compare <em className="italic text-green">online casinos</em>
              </>
            )}
          </h1>
          <p className="m-0 max-w-[60ch] text-[17px] leading-[1.55] text-ink-2">
            {isFr
              ? "Classements, versus et comparatifs thématiques — tous testés à l'argent réel."
              : 'Rankings, versus and themed comparisons — all tested with real money.'}
          </p>
        </div>
      </section>

      {/* Featured: Top 10 */}
      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Classements' : 'Rankings'}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href="/comparatifs/top-10-casinos-en-ligne/"
              className="flex flex-col gap-3 rounded-xl border border-[color-mix(in_srgb,var(--gold)_35%,var(--line))] bg-surface p-6 text-ink no-underline shadow-2 transition-[transform,box-shadow] hover:-translate-y-[3px] hover:shadow-3"
              data-event="comparatif_click"
              data-slug="top-10"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-gold-ink">
                ★ {isFr ? 'Notre classement principal' : 'Our main ranking'}
              </span>
              <h3 className="font-serif text-[22px] font-semibold text-ink">
                {isFr ? 'Top 10 casinos en ligne' : 'Top 10 online casinos'}
              </h3>
              <p className="text-[14px] text-ink-2">
                {isFr
                  ? '47 opérateurs testés · notes /10 · re-testé tous les 90j'
                  : '47 operators tested · /10 ratings · re-tested every 90d'}
              </p>
              <div className="mt-auto flex gap-2">
                {TOP_10.slice(0, 3).map((op) => (
                  <ScorePill key={op.id} score={op.rating} className="text-[13px]" />
                ))}
              </div>
              <span className="font-bold text-green">
                {isFr ? 'Voir le classement →' : 'See ranking →'}
              </span>
            </a>

            <a
              href="/casinos/"
              className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-6 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[3px] hover:shadow-3"
              data-event="comparatif_click"
              data-slug="liste-casinos"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
                {isFr ? 'Comparateur filtrable' : 'Filterable comparison'}
              </span>
              <h3 className="font-serif text-[22px] font-semibold text-ink">
                {isFr ? 'Tous les casinos en ligne' : 'All online casinos'}
              </h3>
              <p className="text-[14px] text-ink-2">
                {isFr
                  ? 'Filtrez par bonus, RTP, méthode de paiement, licence.'
                  : 'Filter by bonus, RTP, payment method, licence.'}
              </p>
              <span className="mt-auto font-bold text-green">
                {isFr ? 'Accéder au comparateur →' : 'Open comparison →'}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Versus */}
      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Casino vs Casino' : 'Casino vs Casino'}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {versusMatchups.map((m) => {
              const opA = operatorBySlug.get(m.slugA)
              const opB = operatorBySlug.get(m.slugB)
              if (!opA || !opB) return null
              return (
                <a
                  key={m.slug}
                  href={`/versus/${m.slug}/`}
                  className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[3px] hover:shadow-2"
                  data-event="versus_click"
                  data-slug={m.slug}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <ScorePill score={opA.rating} className="px-[8px] py-[3px] text-[12px]" />
                    <span className="truncate text-[14px] font-semibold">{opA.name}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-ink-3">vs</span>
                  <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
                    <span className="truncate text-[14px] font-semibold">{opB.name}</span>
                    <ScorePill score={opB.rating} className="px-[8px] py-[3px] text-[12px]" />
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Comparatifs thématiques */}
      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Comparatifs thématiques' : 'Themed comparisons'}
          </h2>
          <p className="mb-6 max-w-[62ch] text-[15.5px] leading-[1.6] text-ink-2">
            {isFr
              ? "Sept angles d'analyse — bonus, retraits, crypto, live, cashback, sans wager — pour trouver l'opérateur qui colle à votre priorité du moment."
              : 'Seven angles of analysis — bonus, withdrawals, crypto, live, cashback, wager-free — to find the operator matching your current priority.'}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {THEMED_COMPARATIFS.map((c) => (
              <a
                key={c.slug}
                href={`/comparatifs/${c.slug}/`}
                className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[3px] hover:shadow-2"
                data-event="comparatif_click"
                data-slug={c.slug}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
                  {isFr ? c.eyebrowFr : c.eyebrowEn}
                </span>
                <h3 className="font-serif text-[18px] font-semibold text-ink">
                  {isFr ? c.titleFr : c.titleEn}
                </h3>
                <p className="text-[14px] text-ink-2">{isFr ? c.descFr : c.descEn}</p>
                <span className="mt-auto font-bold text-green">
                  {isFr ? 'Voir le comparatif →' : 'View comparison →'}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Méthodologie éditoriale */}
      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Comment nous comparons les casinos' : 'How we compare casinos'}
          </h2>
          <div className="max-w-[70ch] space-y-4 text-[15.5px] leading-[1.7] text-ink-2">
            {isFr ? (
              <>
                <p>
                  Nos comparatifs reposent sur des tests à l&apos;argent réel menés par
                  l&apos;équipe éditoriale : inscription complète, dépôt (généralement 50 à 200 €
                  selon la méthode), vérification KYC, sessions de jeu sur plusieurs catégories
                  (slots, live, table), demande de retrait et mesure du délai effectif. Chaque
                  opérateur est re-testé tous les 90 jours — un changement de bonus, de délai de
                  retrait ou de catalogue déclenche une mise à jour immédiate de la fiche concernée.
                </p>
                <p>
                  La notation finale sur 10 pondère 7 critères : bonus et wager, délais de retrait
                  mesurés, catalogue de jeux et RTP, qualité du support francophone, programme de
                  fidélité, méthodes de paiement, et conformité réglementaire. Aucun critère
                  n&apos;est optionnel — un opérateur qui ne propose pas de support FR ou qui a un
                  wager supérieur à 45× ne peut pas atteindre notre note maximale, quel que soit son
                  catalogue.
                </p>
                <p>
                  Les versus comparent deux opérateurs sur 6 à 8 critères, avec un vainqueur par
                  critère et un verdict final nuancé par profil de joueur. Les alternatives
                  répondent à la question « pourquoi chercher ailleurs » : un opérateur peut être
                  excellent pour certains profils et mal aligné avec d&apos;autres — les pages
                  alternatives orientent vers les meilleurs substituts selon les 3 raisons les plus
                  fréquentes.
                </p>
              </>
            ) : (
              <>
                <p>
                  Our comparisons rest on real-money tests run by the editorial team: full
                  registration, deposit (generally €50 to €200 depending on method), KYC
                  verification, gaming sessions across several categories (slots, live, table),
                  withdrawal request and effective delay measurement. Each operator is re-tested
                  every 90 days — any change in bonus, withdrawal delay or catalogue triggers an
                  immediate fiche update.
                </p>
                <p>
                  The final /10 rating weights 7 criteria: bonus and wager, measured withdrawal
                  delays, game catalogue and RTP, French support quality, loyalty programme, payment
                  methods, and regulatory compliance. No criterion is optional — an operator without
                  FR support or with a wager above 45× cannot reach our maximum score, whatever its
                  catalogue.
                </p>
                <p>
                  Versus compare two operators across 6 to 8 criteria, with a winner per criterion
                  and a final verdict nuanced by player profile. Alternatives answer the &quot;why
                  look elsewhere&quot; question: an operator can be excellent for some profiles and
                  misaligned with others — alternatives pages direct toward the best substitutes
                  according to the 3 most frequent reasons.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Alternatives */}
      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Alternatives' : 'Alternatives'}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {TOP_10.slice(0, 5).map((op) => (
              <a
                key={op.id}
                href={`/alternatives/${op.slug}/`}
                className="rounded-lg border border-line bg-surface p-4 text-center text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[3px] hover:shadow-2"
                data-event="alternative_click"
                data-operator={op.slug}
              >
                <p className="mb-1 text-[13px] font-semibold text-ink">
                  {isFr ? 'Alternatives à' : 'Alternatives to'}
                </p>
                <p className="font-bold text-ink">{op.name}</p>
              </a>
            ))}
          </div>
          <div className="mt-6 text-center">
            <CTAButton
              href="/casinos/"
              variant="secondary"
              data-event="review_click"
              data-placement="comparatifs_hub"
            >
              {isFr ? 'Voir tous les casinos' : 'See all casinos'}
            </CTAButton>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Questions fréquentes — Comparatifs' : 'FAQ — Comparisons'}
          </h2>
          <div className="max-w-[72ch] space-y-5">
            {(isFr ? FAQ_FR : FAQ_EN).map((item, i) => (
              <details key={i} className="rounded-lg border border-line bg-surface p-5 text-ink">
                <summary className="cursor-pointer font-serif text-[17px] font-semibold text-ink">
                  {item.question}
                </summary>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-2">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: (isFr ? FAQ_FR : FAQ_EN).map((q) => ({
              '@type': 'Question',
              name: q.question,
              acceptedAnswer: { '@type': 'Answer', text: q.answer },
            })),
          }),
        }}
      />
    </>
  )
}

const THEMED_COMPARATIFS = [
  {
    slug: 'top-10-casinos-en-ligne',
    eyebrowFr: 'Classement principal',
    eyebrowEn: 'Main ranking',
    titleFr: 'Top 10 casinos en ligne 2026',
    titleEn: 'Top 10 online casinos 2026',
    descFr: '47 opérateurs testés, notés /10, re-testés tous les 90 jours.',
    descEn: '47 operators tested, rated /10, re-tested every 90 days.',
  },
  {
    slug: 'meilleur-bonus',
    eyebrowFr: 'Bonus de bienvenue',
    eyebrowEn: 'Welcome bonus',
    titleFr: 'Meilleurs bonus casino 2026',
    titleEn: 'Best casino bonuses 2026',
    descFr: 'Nominal, wager, délais — les meilleures offres triées par valeur réelle.',
    descEn: 'Nominal, wager, timing — the best offers sorted by real value.',
  },
  {
    slug: 'retraits-rapides',
    eyebrowFr: 'Vitesse de retrait',
    eyebrowEn: 'Withdrawal speed',
    titleFr: 'Casinos aux retraits rapides',
    titleEn: 'Fast-withdrawal casinos',
    descFr: 'Crypto 30 secondes, SEPA Instant < 15 min, CB < 24h — classement testé.',
    descEn: 'Crypto 30 seconds, SEPA Instant <15 min, CB <24h — tested ranking.',
  },
  {
    slug: 'crypto',
    eyebrowFr: 'Cryptomonnaies',
    eyebrowEn: 'Cryptocurrencies',
    titleFr: 'Meilleurs casinos crypto',
    titleEn: 'Best crypto casinos',
    descFr: 'BTC, ETH, USDT, SOL — KYC différé et retraits quasi-instantanés.',
    descEn: 'BTC, ETH, USDT, SOL — deferred KYC and near-instant withdrawals.',
  },
  {
    slug: 'live-casino',
    eyebrowFr: 'Live casino',
    eyebrowEn: 'Live casino',
    titleFr: 'Meilleurs casinos live',
    titleEn: 'Best live casinos',
    descFr: 'Evolution, Pragmatic Live, tables francophones, blackjack et roulette HD.',
    descEn: 'Evolution, Pragmatic Live, French tables, HD blackjack and roulette.',
  },
  {
    slug: 'cashback',
    eyebrowFr: 'Cashback',
    eyebrowEn: 'Cashback',
    titleFr: 'Casinos avec cashback',
    titleEn: 'Casinos with cashback',
    descFr: '8 à 15 % sur les pertes, souvent sans wager — avantage mécanique durable.',
    descEn: '8 to 15% on losses, often wager-free — durable mechanical advantage.',
  },
  {
    slug: 'sans-wager',
    eyebrowFr: 'Bonus sans wager',
    eyebrowEn: 'Wager-free bonus',
    titleFr: 'Bonus sans conditions de mise',
    titleEn: 'Wager-free bonuses',
    descFr: 'Gains retirables directement — format rare, surtout sur crypto et VIP.',
    descEn: 'Directly withdrawable winnings — rare format, mainly crypto and VIP.',
  },
]

const FAQ_FR = [
  {
    question: 'Comment choisir entre deux casinos qui ont la même note globale ?',
    answer:
      "La note /10 agrège 7 critères — deux opérateurs à la même note peuvent avoir des profils radicalement différents. Le point de départ est votre priorité du moment : si vous visez la vitesse de retrait, consultez le comparatif retraits-rapides ; si c'est le cashback, le comparatif cashback ; si c'est le volume de jeux, le top 10. Les pages versus (comme Crésus vs Stake, Lucky8 vs Casinozer) sont faites exactement pour arbitrer entre deux candidats de même niveau sur 6-8 critères concrets.",
  },
  {
    question: 'Vos comparatifs intègrent-ils aussi les opérateurs sous licence française (ANJ) ?',
    answer:
      "Oui, mais avec une distinction importante : la licence française ANJ n'autorise que le poker, le sport et l'hippique (Winamax, Betclic, Unibet, PMU, PokerStars). Aucun opérateur de casino en ligne au sens strict (slots, blackjack, roulette) n'est agréé ANJ en France. Nos comparatifs casino se concentrent donc sur les opérateurs offshore (Curaçao, MGA Malte, Anjouan) qui acceptent les joueurs français. Les comparatifs sport et poker sont traités séparément quand pertinent.",
  },
  {
    question: 'À quelle fréquence sont mis à jour les comparatifs ?',
    answer:
      "Chaque fiche opérateur est re-testée tous les 90 jours (cycle complet : inscription, dépôt, session de jeu, retrait, mesure des délais). Les comparatifs thématiques qui s'appuient sur ces fiches sont donc mis à jour en continu. Un changement significatif constaté entre deux cycles (changement de bonus, modification du wager, ajout ou suppression d'une méthode de paiement) déclenche une mise à jour immédiate hors cycle. La date de dernier test est affichée sur chaque fiche.",
  },
  {
    question: 'Comment utiliser les pages versus pour arbitrer entre deux opérateurs ?',
    answer:
      "Les pages versus structurent la comparaison en 6 à 8 critères concrets (bonus, catalogue, retraits, support, VIP, méthodes de paiement...) avec un vainqueur par critère et un verdict final nuancé par profil de joueur. Lisez d'abord le tableau comparatif en haut pour voir la répartition des victoires, puis les sections détaillées pour comprendre les écarts. Le verdict final sépare clairement les critères pour chaque opérateur — vous choisissez selon votre profil, pas selon la note globale.",
  },
  {
    question: "Les comparatifs sont-ils influencés par les partenariats d'affiliation ?",
    answer:
      "Non — la note /10 et le classement reposent exclusivement sur les tests à l'argent réel et les critères documentés dans notre méthodologie. Nous percevons une commission quand un joueur s'inscrit via nos liens, mais cela n'influence ni la note ni le classement. Un opérateur peut être recommandé et ne pas être partenaire, ou être partenaire et pas recommandé (noté faiblement). La transparence sur les partenariats figure sur chaque fiche review.",
  },
  {
    question: 'Quelle est la différence entre vos pages /casinos/ et /comparatifs/ ?',
    answer:
      "/casinos/ est le comparateur filtrable listant tous les opérateurs (slots, table, live, crypto) avec filtres interactifs (bonus, wager, licence, méthode de paiement). /comparatifs/ est l'ensemble des comparatifs éditoriaux structurés par angle (top 10, meilleur bonus, retraits rapides, crypto, live, cashback, sans wager). Utilisez /casinos/ si vous voulez explorer librement, /comparatifs/ si vous cherchez un classement contextualisé sur un critère précis.",
  },
]

const FAQ_EN = [
  {
    question: 'How to choose between two casinos with the same overall rating?',
    answer:
      'The /10 rating aggregates 7 criteria — two operators with the same rating can have radically different profiles. The starting point is your current priority: if you aim for withdrawal speed, consult the fast-withdrawals comparison; if cashback, the cashback comparison; if game volume, the top 10. Versus pages (like Crésus vs Stake, Lucky8 vs Casinozer) are made exactly to arbitrate between two candidates of the same level across 6-8 concrete criteria.',
  },
  {
    question: 'Do your comparisons also include French-licensed (ANJ) operators?',
    answer:
      'Yes, but with an important distinction: the French ANJ licence only authorises poker, sport and horse racing (Winamax, Betclic, Unibet, PMU, PokerStars). No online casino operator in the strict sense (slots, blackjack, roulette) is ANJ-licensed in France. Our casino comparisons therefore focus on offshore operators (Curaçao, Malta MGA, Anjouan) accepting French players. Sport and poker comparisons are handled separately when relevant.',
  },
  {
    question: 'How often are comparisons updated?',
    answer:
      'Each operator fiche is re-tested every 90 days (full cycle: registration, deposit, gaming session, withdrawal, delay measurement). Themed comparisons relying on these fiches are therefore updated continuously. A significant change noted between two cycles (bonus change, wager modification, payment method addition or removal) triggers an immediate off-cycle update. The last test date is displayed on each fiche.',
  },
  {
    question: 'How to use versus pages to arbitrate between two operators?',
    answer:
      'Versus pages structure the comparison in 6 to 8 concrete criteria (bonus, catalogue, withdrawals, support, VIP, payment methods...) with a winner per criterion and a final verdict nuanced by player profile. First read the comparative table at the top to see the win distribution, then the detailed sections to understand the gaps. The final verdict clearly separates criteria for each operator — you choose based on profile, not global rating.',
  },
  {
    question: 'Are comparisons influenced by affiliate partnerships?',
    answer:
      'No — the /10 rating and ranking rest exclusively on real-money tests and criteria documented in our methodology. We receive a commission when a player registers via our links, but this influences neither the rating nor the ranking. An operator can be recommended and not be a partner, or be a partner and not recommended (rated low). Transparency on partnerships appears on each review fiche.',
  },
  {
    question: 'What is the difference between your /casinos/ and /comparatifs/ pages?',
    answer:
      '/casinos/ is the filterable comparison tool listing all operators (slots, table, live, crypto) with interactive filters (bonus, wager, licence, payment method). /comparatifs/ is the set of editorial comparisons structured by angle (top 10, best bonus, fast withdrawals, crypto, live, cashback, wager-free). Use /casinos/ if you want to explore freely, /comparatifs/ if you seek a contextualised ranking on a specific criterion.',
  },
]
