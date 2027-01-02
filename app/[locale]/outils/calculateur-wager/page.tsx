import type { Metadata } from 'next'
export const revalidate = 3600

import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { WagerCalculator } from '@/components/tools/wager-calculator'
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
      ? 'Calculateur de wager casino : perte espérée, mises requises, durée (2027)'
      : 'Casino wager calculator: expected loss, wagering required, duration (2027)',
    description: isFr
      ? 'Calculez instantanément les mises à rouler, la perte espérée et la durée estimée pour transformer un bonus de bienvenue. Formules mathématiques documentées, 5 exemples pré-configurés.'
      : 'Instantly calculate wagering required, expected loss and estimated duration to convert a welcome bonus. Documented mathematical formulas, 5 preset examples.',
    alternates: {
      languages: buildHreflang('/outils/calculateur-wager/', '/tools/wager-calculator/'),
    },
  }
}

const FAQ_FR = [
  {
    question: 'Comment le calculateur calcule-t-il les mises à rouler ?',
    answer:
      "La formule est : mises totales = base × wager. La 'base' est soit le bonus seul (format le plus favorable, utilisé par Crésus, Lucky8, Casinozer sur l'offre principale), soit le dépôt + bonus (format plus contraignant, utilisé par MyStake avec son wager effectif x60). Sélectionnez la base qui correspond aux CGU de l'opérateur. Le wager est le multiplicateur appliqué (typiquement 30 à 50×).",
  },
  {
    question: "Qu'est-ce que la perte espérée et comment est-elle calculée ?",
    answer:
      "La perte espérée est le montant moyen que vous perdrez statistiquement en roulant le wager, sur un très grand nombre de tours. Formule : perte espérée = mises totales × (1 - RTP/100). Exemple : 7 000 € à miser à RTP 96 % → perte espérée = 7 000 × 4 % = 280 €. C'est une espérance mathématique — votre session individuelle peut dévier significativement de cette valeur dans un sens comme dans l'autre.",
  },
  {
    question: 'Le calculateur garantit-il que je vais perdre ou gagner la valeur calculée ?',
    answer:
      "Non, absolument pas. Le calculateur affiche des espérances mathématiques sur un grand nombre de spins — pas une prédiction de votre session. La variance individuelle peut produire un résultat très différent : vous pouvez gagner 500 € quand l'espérance dit -280 €, ou perdre 1 000 € quand l'espérance dit -280 €. Sur une seule session, le RTP et la variance s'expriment faiblement — c'est sur plusieurs milliers de spins qu'ils convergent vers les valeurs théoriques.",
  },
  {
    question: 'Comment choisir le RTP à saisir ?',
    answer:
      "Le RTP moyen des slots du marché offshore FR est de 95,5 à 96,5 %. Pour les slots NetEnt premium (Blood Suckers, Starmania), le RTP monte à 97-98 %. Pour les slots à jackpot progressif, il descend à 92-94 %. La plupart des opérateurs affichent le RTP dans l'infobulle (icône ℹ) de chaque slot. Si vous ne savez pas, utiliser 96 % est une bonne estimation par défaut pour la moyenne des sessions.",
  },
  {
    question: 'Le rythme de 10 tours par minute est-il réaliste ?',
    answer:
      "C'est le rythme moyen d'un joueur attentif qui prend le temps de regarder chaque résultat (6 secondes par spin). Un joueur rapide en auto-spin monte à 20-30 tours/minute. Un joueur en live casino (blackjack, roulette) tombe à 1-2 tours/minute. Ajuster selon votre pratique réelle pour obtenir une durée estimée pertinente.",
  },
  {
    question: 'Pourquoi certains bonus sont-ils impossibles à transformer en pratique ?',
    answer:
      "Trois raisons mathématiques : (1) wager trop élevé par rapport au bonus (ex : 50× sur 150 € = 7 500 € à miser — perte espérée de 300 € avec RTP 96 %), (2) mise maximale pendant le wager très basse (souvent 5 €) qui prolonge considérablement la durée de jeu, (3) délai de validité court (souvent 30 jours) qui force un rythme de jeu intenable. Un bonus avec wager > 45× sur bonus seul, ou > 20× sur dépôt + bonus, est généralement mathématiquement désavantageux — mieux vaut refuser l'offre.",
  },
]

const FAQ_EN = [
  {
    question: 'How does the calculator compute the wagering required?',
    answer:
      "Formula: total wagering = base × wager. 'Base' is either the bonus only (most favourable format, used by Crésus, Lucky8, Casinozer on the main offer), or deposit + bonus (stricter format, used by MyStake with its x60 effective wager). Select the base matching the operator's T&Cs. The wager is the multiplier applied (typically 30 to 50×).",
  },
  {
    question: 'What is the expected loss and how is it computed?',
    answer:
      "Expected loss is the average amount you will statistically lose rolling the wager, over a very large number of spins. Formula: expected loss = total wagering × (1 - RTP/100). Example: €7,000 to wager at 96% RTP → expected loss = €7,000 × 4% = €280. That's a mathematical expectation — your individual session can deviate significantly in either direction.",
  },
  {
    question: 'Does the calculator guarantee I will lose or win the computed value?',
    answer:
      'No, absolutely not. The calculator displays mathematical expectations over a large number of spins — not a prediction of your session. Individual variance can produce very different results: you can win €500 when expectation says -€280, or lose €1,000 when expectation says -€280. Over a single session, RTP and variance express weakly — it is over thousands of spins that they converge to theoretical values.',
  },
  {
    question: 'How to choose the RTP to enter?',
    answer:
      'Average slot RTP on the FR offshore market is 95.5 to 96.5%. For premium NetEnt slots (Blood Suckers, Starmania), RTP rises to 97-98%. For progressive jackpot slots, it drops to 92-94%. Most operators display RTP in the tooltip (ℹ icon) of each slot. If you do not know, using 96% is a good default estimate for session average.',
  },
  {
    question: 'Is 10 spins per minute a realistic pace?',
    answer:
      'That is the average pace of an attentive player taking time to watch each result (6 seconds per spin). A fast auto-spin player reaches 20-30 spins/minute. A live casino player (blackjack, roulette) drops to 1-2 spins/minute. Adjust to your actual practice to get a relevant estimated duration.',
  },
  {
    question: 'Why are some bonuses impossible to convert in practice?',
    answer:
      'Three mathematical reasons: (1) wager too high relative to bonus (e.g. 50× on €150 = €7,500 to wager — expected loss €300 with 96% RTP), (2) very low maximum bet during wagering (often €5) which considerably extends play duration, (3) short validity period (often 30 days) forcing an unsustainable play rhythm. A bonus with wager > 45× on bonus only, or > 20× on deposit + bonus, is generally mathematically unfavourable — better to decline the offer.',
  },
]

export default async function CalculateurWagerPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const isFr = locale === 'fr'
  const faq = isFr ? FAQ_FR : FAQ_EN

  const schemaFAQ = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }}
      />
      <Breadcrumbs
        items={[
          { label: isFr ? 'Accueil' : 'Home', href: '/' },
          { label: isFr ? 'Outils' : 'Tools', href: '/outils/' },
          { label: isFr ? 'Calculateur de wager' : 'Wager calculator' },
        ]}
      />

      <section className="pb-2 pt-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <div className="mb-4 inline-flex items-center gap-[9px] font-mono text-[11.5px] uppercase tracking-[0.14em] text-green before:h-px before:w-[22px] before:bg-gold before:content-['']">
            {isFr ? 'Outil gratuit · calculs instantanés' : 'Free tool · instant calculations'}
          </div>
          <h1 className="mb-[18px] font-serif text-[clamp(30px,4.2vw,46px)] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
            {isFr ? (
              <>
                Calculateur de <em className="italic text-green">wager bonus</em>
              </>
            ) : (
              <>
                Bonus <em className="italic text-green">wager calculator</em>
              </>
            )}
          </h1>
          <p className="m-0 max-w-[68ch] text-[17px] leading-[1.55] text-ink-2">
            {isFr
              ? "Estimez instantanément les mises à rouler, la perte espérée et la durée de jeu pour transformer un bonus. 5 exemples pré-configurés d'opérateurs du marché. Formules documentées."
              : 'Instantly estimate wagering required, expected loss and play duration to convert a bonus. 5 preset examples of market operators. Documented formulas.'}
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <WagerCalculator locale={isFr ? 'fr' : 'en'} />
        </div>
      </section>

      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Les formules utilisées' : 'Formulas used'}
          </h2>
          <div className="max-w-[70ch] space-y-4 text-[15.5px] leading-[1.7] text-ink-2">
            {isFr ? (
              <>
                <p>
                  <strong className="text-ink">Mises totales requises</strong> = base × wager — où
                  la base est soit le bonus seul (format favorable), soit le dépôt + bonus (format
                  plus contraignant). Ce montant représente le volume de mises cumulées à jouer
                  avant de pouvoir retirer le bonus converti en argent réel.
                </p>
                <p>
                  <strong className="text-ink">Perte espérée</strong> = mises totales × (1 -
                  RTP/100). Le house edge (1 - RTP/100) représente la marge mathématique moyenne
                  retenue par la maison sur chaque euro misé. Multiplié par le volume total de
                  mises, il donne la perte moyenne statistique sur la période de wagering.
                </p>
                <p>
                  <strong className="text-ink">Nombre de tours estimés</strong> = mises totales /
                  mise par tour. À mise constante, c&apos;est le nombre minimum de spins à effectuer
                  pour atteindre le volume de wager requis.
                </p>
                <p>
                  <strong className="text-ink">Durée de jeu estimée</strong> = nombre de tours /
                  tours par minute. Ajustez le paramètre &quot;tours par minute&quot; selon votre
                  rythme réel — un joueur attentif tourne à 10/min, un joueur en auto-spin à
                  20-30/min, un joueur live à 1-2/min.
                </p>
                <p>
                  <strong className="text-ink">Résultat net espéré</strong> = (dépôt + bonus - perte
                  espérée) - dépôt. Positif si vous finissez avec plus que votre dépôt initial,
                  négatif sinon. Une espérance négative signifie que, mathématiquement, le bonus ne
                  compense pas le house edge sur les mises requises — c&apos;est fréquent sur les
                  wagers élevés (40×+) ou les RTP bas.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong className="text-ink">Total wagering required</strong> = base × wager —
                  where base is either bonus only (favourable format), or deposit + bonus (stricter
                  format). This amount represents the cumulative wagering volume to play before
                  being able to withdraw the bonus converted to real money.
                </p>
                <p>
                  <strong className="text-ink">Expected loss</strong> = total wagering × (1 -
                  RTP/100). House edge (1 - RTP/100) represents the average mathematical margin
                  retained by the house on each euro wagered. Multiplied by total wagering volume,
                  it gives average statistical loss over the wagering period.
                </p>
                <p>
                  <strong className="text-ink">Estimated number of spins</strong> = total wagering /
                  bet per spin. At constant bet, this is the minimum number of spins to reach the
                  required wagering volume.
                </p>
                <p>
                  <strong className="text-ink">Estimated play duration</strong> = number of spins /
                  spins per minute. Adjust the &quot;spins per minute&quot; parameter to your actual
                  pace — attentive player spins at 10/min, auto-spin at 20-30/min, live player at
                  1-2/min.
                </p>
                <p>
                  <strong className="text-ink">Expected net result</strong> = (deposit + bonus -
                  expected loss) - deposit. Positive if you end with more than initial deposit,
                  negative otherwise. Negative expectation means that, mathematically, the bonus
                  does not offset house edge over the required wagering — common on high wagers
                  (40×+) or low RTPs.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Questions fréquentes' : 'Frequently asked questions'}
          </h2>
          <div className="max-w-[72ch] space-y-5">
            {faq.map((item, i) => (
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

      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Pour aller plus loin' : 'Learn more'}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href="/guides/strategie-slots-rtp/"
              className="rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-2"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {isFr ? 'Guide' : 'Guide'}
              </p>
              <h3 className="font-serif text-[17px] font-semibold text-ink">
                {isFr
                  ? 'Stratégie slots : comprendre le RTP et la variance'
                  : 'Slot strategy: understanding RTP and variance'}
              </h3>
            </a>
            <a
              href="/lexique/#wager"
              className="rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-2"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {isFr ? 'Lexique' : 'Lexicon'}
              </p>
              <h3 className="font-serif text-[17px] font-semibold text-ink">
                {isFr
                  ? 'Définitions : wager, RTP, variance, house edge'
                  : 'Definitions: wager, RTP, variance, house edge'}
              </h3>
            </a>
            <a
              href="/comparatifs/meilleur-bonus/"
              className="rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-2"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {isFr ? 'Comparatif' : 'Comparison'}
              </p>
              <h3 className="font-serif text-[17px] font-semibold text-ink">
                {isFr
                  ? 'Meilleurs bonus casino triés par valeur réelle'
                  : 'Best casino bonuses sorted by real value'}
              </h3>
            </a>
            <a
              href="/comparatifs/sans-wager/"
              className="rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-2"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {isFr ? 'Comparatif' : 'Comparison'}
              </p>
              <h3 className="font-serif text-[17px] font-semibold text-ink">
                {isFr
                  ? 'Bonus sans wager : gains retirables directement'
                  : 'Wager-free bonuses: directly withdrawable winnings'}
              </h3>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
