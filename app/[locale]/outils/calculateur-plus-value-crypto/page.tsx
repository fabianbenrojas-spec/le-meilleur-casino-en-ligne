import type { Metadata } from 'next'
export const revalidate = 3600

import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { CryptoCapitalGainCalculator } from '@/components/tools/crypto-capital-gain-calculator'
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
      ? 'Calculateur plus-value crypto 2027 : impôt PFU 30 % (art. 150 VH bis)'
      : '2027 crypto capital gain calculator: 30% PFU tax (art. 150 VH bis)',
    description: isFr
      ? "Calculez instantanément la plus-value imposable et l'impôt PFU 30 % sur vos cessions de cryptomonnaies (incluant retraits de casino crypto). Formule officielle article 150 VH bis du CGI."
      : 'Instantly calculate taxable capital gain and 30% PFU tax on your crypto cessions (including crypto casino withdrawals). Official formula art. 150 VH bis of French General Tax Code.',
    alternates: {
      languages: buildHreflang(
        '/outils/calculateur-plus-value-crypto/',
        '/tools/crypto-capital-gain-calculator/'
      ),
    },
  }
}

const FAQ_FR = [
  {
    question: 'Quelle est la formule officielle de calcul de la plus-value crypto en France ?',
    answer:
      "L'article 150 VH bis du Code général des impôts définit la formule : Plus-value = Prix de cession - (Prix total d'acquisition × Prix de cession / Valeur globale du portefeuille). Cette formule pondérée tient compte du fait que vous ne cédez souvent qu'une fraction de votre portefeuille crypto à la fois. Le prorata du coût d'acquisition est calculé proportionnellement à la part cédée, pas sur la totalité de ce que vous avez payé.",
  },
  {
    question: "Qu'est-ce que le seuil d'exonération de 305 € ?",
    answer:
      "Si le total de vos cessions crypto sur l'année civile reste sous 305 €, les plus-values réalisées sont exonérées d'impôt — vous n'avez rien à déclarer. Au-delà, l'ensemble des plus-values de l'année (pas seulement la partie au-dessus du seuil) devient imposable au PFU 30 %. Ce seuil s'applique au total des cessions, pas aux plus-values — 500 € de cessions avec 50 € de plus-value déclenche l'imposition sur les 50 €.",
  },
  {
    question: 'Une utilisation de crypto sur un casino compte-t-elle comme une cession ?',
    answer:
      'Oui. La doctrine française (BOFiP BOI-RPPM-PVBMC-30-30) considère comme cession toute conversion crypto → fiat, crypto → crypto, ou utilisation de crypto pour acheter un bien ou un service. Déposer des BTC sur Stake, les utiliser pour miser, puis les retirer en USDT constitue potentiellement plusieurs cessions imposables. Le traitement exact des mises en jeu reste débattu — consulter un expert-comptable pour une situation à fort volume.',
  },
  {
    question: "Qu'est-ce que le PFU 30 % et comment se décompose-t-il ?",
    answer:
      "Le PFU (Prélèvement Forfaitaire Unique), aussi appelé 'flat tax', est le régime d'imposition par défaut des plus-values de cession d'actifs numériques depuis 2019. Il s'élève à 30 % au total, décomposés en 12,8 % d'impôt sur le revenu + 17,2 % de prélèvements sociaux. Les plus-values sont calculées à la cession et déclarées annuellement via le formulaire 2086 joint à la déclaration de revenus (2042).",
  },
  {
    question: 'Les moins-values peuvent-elles être imputées sur les plus-values ?',
    answer:
      "Oui, mais seulement sur les plus-values de même nature réalisées la même année. Une moins-value sur une cession crypto peut compenser une plus-value sur une autre cession crypto de la même année. Impossible en revanche d'imputer une moins-value crypto sur des revenus d'autres natures (salaires, dividendes, plus-values mobilières classiques). Les moins-values non imputées la même année ne sont pas reportables sur les années suivantes — c'est une spécificité du régime crypto français.",
  },
  {
    question: 'Ce calculateur remplace-t-il un expert-comptable pour ma déclaration ?',
    answer:
      "Non. Ce calculateur donne une estimation fiable de l'ordre de grandeur de votre imposition sur une situation simple. Pour une situation complexe (plusieurs années, trading fréquent, portefeuille diversifié sur plusieurs blockchains, utilisation de stablecoins, staking, NFT…), consulter un expert-comptable spécialisé crypto reste indispensable. Les outils de tracking dédiés (Koinly, Waltio, CoinTracker, Rotki) agrègent automatiquement vos opérations via API exchanges pour produire un rapport fiscal exportable au format 2086.",
  },
]

const FAQ_EN = [
  {
    question: 'What is the official formula for calculating crypto capital gain in France?',
    answer:
      'Article 150 VH bis of the French General Tax Code defines the formula: Capital gain = Cession price - (Total acquisition price × Cession price / Global portfolio value). This weighted formula accounts for the fact that you often only cede a fraction of your crypto portfolio at a time. The prorata acquisition cost is calculated proportionally to the ceded share, not on the totality of what you paid.',
  },
  {
    question: 'What is the €305 exemption threshold?',
    answer:
      "If the total of your crypto cessions over the calendar year stays below €305, realised capital gains are tax-exempt — you have nothing to declare. Beyond, all the year's capital gains (not only the portion above the threshold) become taxable at 30% PFU. This threshold applies to total cessions, not to gains — €500 of cessions with €50 of gain triggers taxation on the €50.",
  },
  {
    question: 'Does using crypto on a casino count as a cession?',
    answer:
      'Yes. French doctrine (BOFiP BOI-RPPM-PVBMC-30-30) considers as cession any crypto → fiat conversion, crypto → crypto, or using crypto to buy a good or service. Depositing BTC on Stake, using them to wager, then withdrawing in USDT potentially constitutes several taxable cessions. The exact treatment of wagers remains debated — consult a chartered accountant for a high-volume situation.',
  },
  {
    question: 'What is the 30% PFU and how is it broken down?',
    answer:
      "The PFU (Prélèvement Forfaitaire Unique), also called 'flat tax', is the default taxation regime for capital gains on cession of digital assets since 2019. It totals 30%, broken down into 12.8% income tax + 17.2% social contributions. Capital gains are calculated at cession and declared annually via form 2086 attached to the income tax return (2042).",
  },
  {
    question: 'Can losses be offset against gains?',
    answer:
      'Yes, but only against gains of the same nature realised the same year. A loss on a crypto cession can offset a gain on another crypto cession of the same year. Impossible however to offset a crypto loss against income of other natures (salaries, dividends, classic financial gains). Losses not offset the same year are not carried over to subsequent years — a specificity of the French crypto regime.',
  },
  {
    question: 'Does this calculator replace a chartered accountant for my declaration?',
    answer:
      'No. This calculator gives a reliable estimate of the order of magnitude of your taxation on a simple situation. For a complex situation (multiple years, frequent trading, portfolio diversified across several blockchains, stablecoin use, staking, NFT…), consulting a crypto-specialised chartered accountant remains essential. Dedicated tracking tools (Koinly, Waltio, CoinTracker, Rotki) automatically aggregate your operations via exchange APIs to produce a tax report exportable in 2086 format.',
  },
]

export default async function CalculateurPlusValueCryptoPage({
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
          { label: isFr ? 'Calculateur plus-value crypto' : 'Crypto capital gain calculator' },
        ]}
      />

      <section className="pb-2 pt-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <div className="mb-4 inline-flex items-center gap-[9px] font-mono text-[11.5px] uppercase tracking-[0.14em] text-green before:h-px before:w-[22px] before:bg-gold before:content-['']">
            {isFr
              ? 'Outil gratuit · formule officielle art. 150 VH bis'
              : 'Free tool · official formula art. 150 VH bis'}
          </div>
          <h1 className="mb-[18px] font-serif text-[clamp(30px,4.2vw,46px)] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
            {isFr ? (
              <>
                Calculateur <em className="italic text-green">plus-value crypto</em> 2027
              </>
            ) : (
              <>
                2027 <em className="italic text-green">crypto capital gain</em> calculator
              </>
            )}
          </h1>
          <p className="m-0 max-w-[72ch] text-[17px] leading-[1.55] text-ink-2">
            {isFr
              ? "Estimez instantanément l'impôt dû sur vos cessions de cryptomonnaies (y compris les retraits de casino crypto). Formule officielle de l'article 150 VH bis du CGI, seuil d'exonération 305 €/an appliqué automatiquement, décomposition PFU 30 %."
              : 'Instantly estimate tax due on your crypto cessions (including crypto casino withdrawals). Official formula of article 150 VH bis of French GTC, €305/year exemption threshold applied automatically, 30% PFU breakdown.'}
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <CryptoCapitalGainCalculator locale={isFr ? 'fr' : 'en'} />
        </div>
      </section>

      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr
              ? "La formule de l'article 150 VH bis expliquée"
              : 'Article 150 VH bis formula explained'}
          </h2>
          <div className="max-w-[72ch] space-y-4 text-[15.5px] leading-[1.7] text-ink-2">
            {isFr ? (
              <>
                <p>
                  La formule officielle de calcul de la plus-value sur cession d&apos;actifs
                  numériques, telle que définie par l&apos;article 150 VH bis du Code général des
                  impôts, est :
                </p>
                <pre className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-[13px] text-ink">
                  <code>{`Plus-value = Prix de cession - (Prix total d'acquisition × Prix de cession / Valeur globale du portefeuille)

soit : PV = PC - (PTA × PC / VGP)`}</code>
                </pre>
                <p>
                  <strong className="text-ink">PTA (Prix total d&apos;acquisition)</strong> : la
                  somme de tous vos achats crypto en euro depuis le début (frais d&apos;achat
                  inclus). Cette valeur reste stable d&apos;une cession à l&apos;autre tant que vous
                  n&apos;achetez pas de nouvelle crypto.
                </p>
                <p>
                  <strong className="text-ink">VGP (Valeur globale du portefeuille)</strong> : la
                  valeur totale en euro de votre portefeuille crypto au moment de la cession. Elle
                  inclut toutes vos cryptos, sur toutes les blockchains, sur tous les wallets et
                  exchanges. Cette valeur varie avec le cours.
                </p>
                <p>
                  <strong className="text-ink">PC (Prix de cession)</strong> : le montant en euro de
                  la conversion (vente de BTC en euros, conversion ETH → USDT, utilisation pour
                  dépôt sur un casino crypto, paiement d&apos;un service en crypto…).
                </p>
                <p>
                  <strong className="text-ink">Logique sous-jacente</strong> : la formule pondère le
                  coût d&apos;acquisition par le ratio &quot;part cédée / part totale du
                  portefeuille&quot;. Vous n&apos;imputez donc que la fraction pertinente du coût
                  total de votre portefeuille sur chaque cession — pas la totalité de ce que vous
                  avez payé à l&apos;origine.
                </p>
                <p>
                  <strong className="text-ink">Cas pratique</strong> : vous avez acheté 1 BTC à 30
                  000 €. Le BTC vaut maintenant 50 000 € (votre VGP = 50 000 €). Vous cédez 5 000 €
                  (0,1 BTC) pour déposer sur Stake. PV = 5 000 - (30 000 × 5 000 / 50 000) = 5 000 -
                  3 000 = 2 000 €. Vous avez réalisé 2 000 € de plus-value imposable sur cette
                  cession.
                </p>
              </>
            ) : (
              <>
                <p>
                  The official formula for calculating capital gain on cession of digital assets, as
                  defined by article 150 VH bis of the French General Tax Code, is:
                </p>
                <pre className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-[13px] text-ink">
                  <code>{`Capital gain = Cession price - (Total acquisition price × Cession price / Global portfolio value)

i.e. CG = CP - (TAP × CP / GPV)`}</code>
                </pre>
                <p>
                  <strong className="text-ink">TAP (Total acquisition price)</strong>: sum of all
                  your crypto purchases in euros since the beginning (purchase fees included). This
                  value stays stable from one cession to another as long as you do not buy new
                  crypto.
                </p>
                <p>
                  <strong className="text-ink">GPV (Global portfolio value)</strong>: total value in
                  euros of your crypto portfolio at the time of cession. Includes all your cryptos,
                  on all blockchains, on all wallets and exchanges. This value varies with the
                  price.
                </p>
                <p>
                  <strong className="text-ink">CP (Cession price)</strong>: the amount in euros of
                  the conversion (BTC sale in euros, ETH → USDT conversion, use for deposit on a
                  crypto casino, payment of a service in crypto…).
                </p>
                <p>
                  <strong className="text-ink">Underlying logic</strong>: the formula weights the
                  acquisition cost by the &quot;ceded part / total portfolio part&quot; ratio. You
                  therefore only impute the relevant fraction of your portfolio&apos;s total cost on
                  each cession — not the totality of what you paid originally.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Sources officielles' : 'Official sources'}
          </h2>
          <ul className="m-0 list-none space-y-3 pl-0 text-[15px] leading-[1.6] text-ink-2">
            <li className="rounded-md border border-line bg-surface p-4">
              <strong className="text-ink">Article 150 VH bis du Code général des impôts</strong> —
              régime des plus-values de cession d&apos;actifs numériques, consultable sur{' '}
              <a
                href="https://www.legifrance.gouv.fr"
                className="text-green hover:underline"
                target="_blank"
                rel="noopener"
              >
                legifrance.gouv.fr
              </a>
            </li>
            <li className="rounded-md border border-line bg-surface p-4">
              <strong className="text-ink">BOFiP BOI-RPPM-PVBMC-30-30</strong> — doctrine fiscale
              détaillée sur l&apos;application du régime, consultable sur{' '}
              <a
                href="https://bofip.impots.gouv.fr"
                className="text-green hover:underline"
                target="_blank"
                rel="noopener"
              >
                bofip.impots.gouv.fr
              </a>
            </li>
            <li className="rounded-md border border-line bg-surface p-4">
              <strong className="text-ink">Article 1649 A du CGI</strong> — obligation de
              déclaration des comptes à l&apos;étranger (formulaire 3916), applicable aux comptes
              crypto chez les exchanges et casinos crypto offshore
            </li>
            <li className="rounded-md border border-line bg-surface p-4">
              <strong className="text-ink">Formulaire 2086</strong> — déclaration des plus-values
              sur actifs numériques, à joindre à la déclaration de revenus annuelle (2042).
              Téléchargeable sur{' '}
              <a
                href="https://www.impots.gouv.fr"
                className="text-green hover:underline"
                target="_blank"
                rel="noopener"
              >
                impots.gouv.fr
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-bg-sunken py-10">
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

      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Pour aller plus loin' : 'Learn more'}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href="/guides/fiscalite-crypto/"
              className="rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-2"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {isFr ? 'Guide' : 'Guide'}
              </p>
              <h3 className="font-serif text-[17px] font-semibold text-ink">
                {isFr
                  ? "Fiscalité des gains crypto issus d'un casino en ligne"
                  : 'Crypto gambling winnings tax rules'}
              </h3>
            </a>
            <a
              href="/guides/fiscalite/"
              className="rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-2"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {isFr ? 'Guide' : 'Guide'}
              </p>
              <h3 className="font-serif text-[17px] font-semibold text-ink">
                {isFr
                  ? 'Fiscalité des gains de jeu en France'
                  : 'French gambling winnings taxation'}
              </h3>
            </a>
            <a
              href="/outils/calculateur-wager/"
              className="rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-2"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {isFr ? 'Outil' : 'Tool'}
              </p>
              <h3 className="font-serif text-[17px] font-semibold text-ink">
                {isFr ? 'Calculateur de wager bonus' : 'Bonus wager calculator'}
              </h3>
            </a>
            <a
              href="/lexique/#formulaire-3916"
              className="rounded-lg border border-line bg-surface p-5 text-ink no-underline shadow-1 transition-[transform,box-shadow] hover:-translate-y-[2px] hover:shadow-2"
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {isFr ? 'Lexique' : 'Lexicon'}
              </p>
              <h3 className="font-serif text-[17px] font-semibold text-ink">
                {isFr ? 'Définitions fiscales et crypto' : 'Tax and crypto definitions'}
              </h3>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
