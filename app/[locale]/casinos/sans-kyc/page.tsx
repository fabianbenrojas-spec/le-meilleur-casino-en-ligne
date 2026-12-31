import type { Metadata } from 'next'
export const revalidate = 3600

import { HubShell } from '@/components/hub/hub-shell'
import { operatorsWithoutKyc } from '@/config/operators'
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
      ? 'Casino Sans KYC 2027 : les 7 sites testés avec vérification différée'
      : 'No-KYC Casino 2027: 7 tested sites with deferred verification',
    description: isFr
      ? "Casinos en ligne avec vérification d'identité différée ou optionnelle en 2027 : seuil KYC exact par opérateur, crypto, délais de retrait réels, politique AMLD5. 7 sites testés et comparés. 18+"
      : 'Online casinos with deferred or optional identity verification in 2027: per-operator KYC threshold, crypto, actual withdrawal times, AMLD5 policy. 7 sites tested and compared. 18+',
    alternates: {
      canonical: '/casinos/sans-kyc/',
      languages: buildHreflang('/casinos/sans-kyc/'),
    },
  }
}

const FAQ_FR = [
  {
    question: "Qu'est-ce qu'un casino « sans KYC » au sens propre ?",
    answer:
      "Un casino « sans KYC » est une plateforme qui n'exige pas de documents d'identité avant de laisser jouer. En pratique, cela signifie un KYC différé — la vérification est déclenchée au premier retrait significatif (généralement à partir de 2 000–5 000 €) ou si le casino détecte une activité inhabituelle (gros gains soudains, chargements répétés). Aucun casino sérieux ne renonce totalement au KYC : c'est une obligation légale anti-blanchiment (AML) dans le monde entier.",
  },
  {
    question: "Est-ce légal de jouer sans vérification d'identité en France ?",
    answer:
      "Oui, à condition que le casino soit déclaré dans une juridiction reconnue (Curaçao, MGA) et que vous ne contourniez pas la réglementation française. Les casinos ANJ (licence française) imposent le KYC dès l'inscription. Les casinos offshore acceptent les joueurs français sans KYC immédiat, mais sont techniquement dans une zone grise légale. Le joueur ne commet pas d'infraction en jouant — c'est l'opérateur qui assume la responsabilité réglementaire.",
  },
  {
    question: 'À quel moment le KYC est-il déclenché malgré tout ?',
    answer:
      "Quatre situations déclenchent systématiquement le KYC, même dans les casinos les plus permissifs : (1) Premier retrait dépassant un seuil (typiquement 2 000 € pour les casinos crypto). (2) Dépôts cumulés dépassant un plafond mensuel (souvent 5 000–10 000 €). (3) Détection d'une activité inhabituelle ou suspicion de blanchiment. (4) Activation d'un programme VIP ou de cashback. Préparez toujours vos documents d'identité à l'avance — bloquer un retrait de plusieurs milliers d'euros pour un document manquant est une situation évitable.",
  },
  {
    question: 'Les casinos sans KYC sont-ils aussi sûrs que les autres ?',
    answer:
      "La sécurité d'un casino dépend de sa licence, pas de sa politique KYC. Wild Sultan (Curaçao) et Horus Casino (Curaçao) ont des politiques KYC légères mais restent des plateformes sérieuses avec des audits réguliers. BitcoinPenguin et Stake fonctionnent en crypto pur : la sécurité repose sur la cryptographie blockchain, pas sur une vérification d'identité papier. Le risque réel d'un casino sans KYC n'est pas la sécurité — c'est l'absence de recours en cas de litige, puisque la relation client est moins formalisée.",
  },
  {
    question: 'Quelle est la différence entre un casino sans KYC et un casino crypto ?',
    answer:
      'Les deux se recoupent mais ne sont pas identiques. Un casino crypto accepte les cryptomonnaies mais peut quand même demander un KYC strict (comme certaines grandes plateformes). Un casino sans KYC peut théoriquement accepter des paiements fiat (carte, e-wallet) avec une vérification différée. Dans la pratique, les casinos avec les politiques KYC les plus légères sont effectivement les casinos crypto (Stake, BitcoinPenguin) car les transactions blockchain sont pseudonymes par nature.',
  },
  {
    question: 'Combien de temps prend un retrait sur un casino sans KYC ?',
    answer:
      "L'intérêt principal d'un casino sans KYC est précisément le délai de retrait court : sans file d'attente de vérification documentaire, les délais tombent à 5-15 minutes pour les retraits en crypto (Stake, BitcoinPenguin), 30 minutes à 2 heures pour les retraits fiat via e-wallet (Horus Casino, Vegadream), et 24 heures maximum pour les virements bancaires. En comparaison, un casino avec KYC complet traite typiquement un premier retrait en 24 à 72 heures, le temps de valider les documents.",
  },
  {
    question: 'Comment reconnaître un casino sans KYC fiable en 2027 ?',
    answer:
      "Quatre signaux à vérifier avant de déposer : (1) la licence réelle, consultable sur le registre du régulateur (Curaçao GCB, Anjouan OFA, Malta Gaming Authority) et non une simple mention dans le footer. (2) les CGU accessibles et à jour, qui doivent documenter le seuil KYC exact et les méthodes de vérification. (3) l'historique de paiement, vérifiable sur AskGamblers ou Casino.Guru. (4) un support client qui répond en moins d'une heure en journée avant même toute inscription. Un casino qui échoue à l'un de ces quatre tests ne devrait pas héberger vos dépôts.",
  },
  {
    question: 'Pourquoi les casinos ANJ demandent-ils toujours un KYC strict ?',
    answer:
      "Les cinq opérateurs agréés en France (Winamax, Betclic, Unibet, PMU, PokerStars) relèvent de la loi française de 2010 et des directives anti-blanchiment européennes, qui imposent une vérification d'identité complète dès l'inscription et avant tout retrait. C'est non négociable pour une licence ANJ. Cette contrainte explique pourquoi les joueurs qui cherchent la discrétion ou un onboarding rapide se tournent vers des opérateurs offshore sous licence Curaçao, Anjouan ou MGA, qui gardent une marge de manœuvre réglementaire plus souple.",
  },
  {
    question: 'Quels casinos crypto proposent le KYC le plus différé en 2027 ?',
    answer:
      "Parmi les opérateurs testés, Stake Casino et BitcoinPenguin se distinguent par les seuils KYC les plus élevés (respectivement 2 BTC et 1 BTC de retrait cumulé avant déclenchement). Les deux acceptent Bitcoin, Ethereum, Litecoin et plusieurs stablecoins. MyStake propose un KYC différé jusqu'à 1 000 € par mois en mixte fiat/crypto. Ces seuils peuvent évoluer selon l'activité du joueur : un signalement AML du prestataire de paiement ou une activité jugée atypique peut déclencher un KYC anticipé, quel que soit le seuil nominal.",
  },
]

const FAQ_EN = [
  {
    question: 'What exactly is a "no-KYC casino"?',
    answer:
      'A "no-KYC casino" is a platform that does not require identity documents before letting you play. In practice, this means deferred KYC — verification is triggered at the first significant withdrawal (usually from €2,000–€5,000) or if the casino detects unusual activity. No serious casino completely waives KYC: it is a legal anti-money laundering (AML) obligation worldwide.',
  },
  {
    question: 'Is it legal to play without identity verification in France?',
    answer:
      'Yes, provided the casino is registered in a recognised jurisdiction (Curaçao, MGA) and you are not circumventing French regulations. ANJ casinos (French licence) require KYC from registration. Offshore casinos accept French players without immediate KYC but operate in a legal grey area. The player does not commit an offence by playing — it is the operator that bears the regulatory responsibility.',
  },
  {
    question: 'When is KYC triggered despite the light policy?',
    answer:
      'Four situations systematically trigger KYC even in the most permissive casinos: (1) First withdrawal exceeding a threshold (typically €2,000 for crypto casinos). (2) Cumulative deposits exceeding a monthly cap (often €5,000–€10,000). (3) Detection of unusual activity or money laundering suspicion. (4) Activation of a VIP or cashback programme. Always prepare your identity documents in advance — blocking a withdrawal of several thousand euros over a missing document is an avoidable situation.',
  },
  {
    question: 'Are no-KYC casinos as safe as others?',
    answer:
      "A casino's safety depends on its licence, not its KYC policy. Wild Sultan (Curaçao) and Horus Casino (Curaçao) have light KYC policies but remain serious platforms with regular audits. BitcoinPenguin and Stake run on pure crypto: security relies on blockchain cryptography, not paper identity verification. The real risk of a no-KYC casino is not safety — it is the lack of recourse in case of dispute, since the customer relationship is less formalised.",
  },
  {
    question: 'What is the difference between a no-KYC casino and a crypto casino?',
    answer:
      'The two overlap but are not identical. A crypto casino accepts cryptocurrencies but can still require strict KYC (as some large platforms do). A no-KYC casino could theoretically accept fiat payments (card, e-wallet) with deferred verification. In practice, the casinos with the lightest KYC policies are indeed crypto casinos (Stake, BitcoinPenguin) because blockchain transactions are pseudonymous by nature.',
  },
  {
    question: 'How long does a withdrawal take at a no-KYC casino?',
    answer:
      'The main benefit of a no-KYC casino is precisely the short withdrawal time: without the document verification queue, timings drop to 5-15 minutes for crypto withdrawals (Stake, BitcoinPenguin), 30 minutes to 2 hours for fiat withdrawals via e-wallet (Horus Casino, Vegadream), and 24 hours maximum for bank transfers. By comparison, a casino with full KYC typically processes a first withdrawal in 24 to 72 hours, the time needed to validate documents.',
  },
  {
    question: 'How do I recognise a reliable no-KYC casino in 2027?',
    answer:
      "Four signals to check before depositing: (1) the actual licence, verifiable on the regulator's registry (Curaçao GCB, Anjouan OFA, Malta Gaming Authority) and not just a mention in the footer. (2) accessible and up-to-date terms, which must document the exact KYC threshold and verification methods. (3) payment history, verifiable on AskGamblers or Casino.Guru. (4) a support team that answers in under an hour during business hours, before any sign-up. A casino that fails any of these four tests should not hold your deposits.",
  },
  {
    question: 'Why do ANJ casinos always require strict KYC?',
    answer:
      'The five French-licensed operators (Winamax, Betclic, Unibet, PMU, PokerStars) are bound by the French 2010 gambling law and European anti-money laundering directives, which require full identity verification at registration and before any withdrawal. This is non-negotiable for an ANJ licence. That constraint is why players looking for discretion or faster onboarding turn to offshore operators under Curaçao, Anjouan or MGA licences, which retain more regulatory flexibility.',
  },
  {
    question: 'Which crypto casinos offer the most deferred KYC in 2027?',
    answer:
      'Among the operators we tested, Stake Casino and BitcoinPenguin stand out with the highest KYC thresholds (respectively 2 BTC and 1 BTC of cumulative withdrawals before verification). Both accept Bitcoin, Ethereum, Litecoin and several stablecoins. MyStake offers deferred KYC up to €1,000 per month in mixed fiat/crypto. These thresholds can shift depending on player activity: an AML flag from the payment processor or activity deemed atypical can trigger early KYC regardless of the nominal threshold.',
  },
]

export default async function SansKycPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const isFr = locale === 'fr'

  const byRating = [...operatorsWithoutKyc].sort((a, b) => b.rating - a.rating)

  const BASE_URL =
    process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://www.le-meilleur-casino-en-ligne.fr'
  const schemaItemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isFr ? 'Casinos sans KYC France 2027' : 'No-KYC Casinos France 2027',
    itemListElement: byRating.slice(0, 10).map((op, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: op.name,
      url: `${BASE_URL}${isFr ? '' : '/en'}/casinos/${op.slug}/`,
    })),
  }
  const schemaFAQ = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (isFr ? FAQ_FR : FAQ_EN).map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  }

  return (
    <HubShell
      pageType="casino_sans_kyc"
      locale={locale}
      breadcrumbItems={[
        { label: isFr ? 'Accueil' : 'Home', href: '/' },
        { label: isFr ? 'Casinos en ligne' : 'Online Casinos', href: '/casinos/' },
        { label: isFr ? 'Sans KYC' : 'No KYC' },
      ]}
      eyebrow={
        isFr
          ? 'KYC différé · Crypto · Discrétion · 2027'
          : 'Deferred KYC · Crypto · Privacy-first · 2027'
      }
      heading={
        isFr ? (
          <>
            Casinos sans KYC <em className="not-italic text-green">pour joueurs français</em>
          </>
        ) : (
          <>
            <em className="not-italic text-green">No-KYC casinos</em> for French players
          </>
        )
      }
      intro={
        isFr
          ? "La vérification d'identité est différée — pas absente. Ces casinos permettent de déposer et de jouer sans document immédiat, mais déclenchent le KYC au premier retrait significatif. Politique documentée et testée par notre équipe."
          : 'Identity verification is deferred — not absent. These casinos let you deposit and play without immediate documents, but trigger KYC at first significant withdrawal. Policy documented and tested by our team.'
      }
      schemaItemList={schemaItemList}
      schemaFAQ={schemaFAQ}
      operators={byRating}
      configKey="sans_kyc"
      editorialH2={
        isFr ? "Qu'est-ce qu'un casino sans KYC exactement ?" : 'What is a no-KYC casino exactly?'
      }
      editorialContent={
        isFr ? (
          <div className="space-y-4 text-[15.5px] leading-[1.7] text-ink-2">
            <p>
              Le KYC (Know Your Customer) est un processus réglementaire imposé aux plateformes
              financières, casinos inclus. Il consiste à vérifier l&apos;identité du joueur via des
              documents officiels (pièce d&apos;identité, justificatif de domicile) avant de traiter
              des transactions importantes. Cette obligation découle des directives{' '}
              <strong className="text-ink">anti-blanchiment (AML)</strong> en vigueur dans
              l&apos;Union européenne et dans la plupart des juridictions.
            </p>
            <h3 className="font-serif text-[17px] font-medium text-ink">
              KYC différé vs KYC absent : une distinction cruciale
            </h3>
            <p>
              Aucun casino sérieux n&apos;est réellement &quot;sans KYC&quot; : tous les opérateurs
              sont tenus de vérifier l&apos;identité de leurs joueurs à un moment ou un autre. Ce
              que les casinos de cette sélection proposent, c&apos;est un{' '}
              <strong className="text-ink">KYC différé</strong> : vous pouvez déposer, jouer et
              retirer de petits montants sans fournir de documents. La vérification est déclenchée à
              partir d&apos;un certain seuil (généralement 2 000 à 5 000 €) ou en cas
              d&apos;activité inhabituelle.
            </p>
            <p>
              Les casinos 100% crypto (Stake, BitcoinPenguin) vont encore plus loin : les
              transactions blockchain sont pseudonymes par nature, ce qui permet des dépôts et
              retraits sans identification pour des montants modérés. Mais même ces plateformes
              peuvent demander une vérification si vous atteignez des seuils élevés ou si vous
              souhaitez activer certains avantages VIP.
            </p>
            <p>
              Notre recommandation : ne considérez pas le KYC comme un obstacle à éviter, mais comme
              une protection. Un casino qui vous demande vos documents pour traiter un retrait de 5
              000 € est un casino qui <strong className="text-ink">a vocation à payer</strong>.
              Préparez vos documents à l&apos;avance pour éviter tout blocage au moment où vous
              souhaitez retirer des gains importants.
            </p>
            <h3 className="font-serif text-[17px] font-medium text-ink">
              Le cadre AMLD5 et les seuils européens
            </h3>
            <p>
              La{' '}
              <strong className="text-ink">5e directive anti-blanchiment européenne (AMLD5)</strong>
              , en vigueur depuis janvier 2020, impose aux opérateurs sous juridiction UE de
              vérifier l&apos;identité du joueur dès 2 000 € cumulés sur 30 jours glissants. Les
              opérateurs licenciés hors UE (Curaçao, Anjouan, Costa Rica) ne sont pas soumis à cette
              directive et fixent leur propre seuil, souvent beaucoup plus élevé : typiquement 2 BTC
              cumulés chez les grands casinos crypto, soit un ordre de grandeur de plusieurs
              dizaines de milliers d&apos;euros. Cette différence réglementaire explique
              l&apos;essentiel du marché &quot;sans KYC&quot; aujourd&apos;hui : il est
              structurellement adossé aux juridictions offshore.
            </p>
            <p>
              Côté joueur français : jouer sur un opérateur offshore qui applique un KYC différé
              n&apos;est pas une infraction. C&apos;est l&apos;opérateur qui assume la
              responsabilité réglementaire de ne pas être agréé ANJ. Le KYC différé, en revanche, ne
              protège pas contre les obligations fiscales françaises : des gains récurrents restent
              théoriquement imposables, et les mouvements crypto sont traçables par
              l&apos;administration fiscale indépendamment du KYC côté opérateur.
            </p>
            <h3 className="font-serif text-[17px] font-medium text-ink">
              Comment nous testons — critères et méthodologie
            </h3>
            <p>
              Chaque opérateur retenu dans cette sélection a été évalué sur cinq critères, pondérés
              dans notre grille de notation : <strong className="text-ink">seuil KYC réel</strong>{' '}
              (25 %) — lu dans les CGU et vérifié par un retrait test au-dessus du seuil annoncé ;{' '}
              <strong className="text-ink">délai de retrait effectif</strong> (25 %) — mesuré sur un
              échantillon de retraits en crypto et en fiat ;{' '}
              <strong className="text-ink">licence et juridiction</strong> (20 %) — vérifiée
              directement sur le registre du régulateur, pas seulement dans le footer ;{' '}
              <strong className="text-ink">qualité du support</strong> (15 %) — testée en français
              ou en anglais avant inscription et après une demande de retrait ;{' '}
              <strong className="text-ink">catalogue de jeux et providers</strong> (15 %) — nombre
              de titres, présence d&apos;Evolution / Pragmatic / Hacksaw, live casino, originals.
              Les opérateurs qui échouent à l&apos;un des quatre premiers critères sont écartés,
              quelle que soit leur réputation marketing.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-[15.5px] leading-[1.7] text-ink-2">
            <p>
              KYC (Know Your Customer) is a regulatory process imposed on financial platforms,
              including casinos. It involves verifying the player&apos;s identity through official
              documents (ID, proof of address) before processing significant transactions. This
              obligation stems from{' '}
              <strong className="text-ink">anti-money laundering (AML)</strong> directives in the
              European Union and most jurisdictions.
            </p>
            <h3 className="font-serif text-[17px] font-medium text-ink">
              Deferred KYC vs absent KYC: a crucial distinction
            </h3>
            <p>
              No serious casino is truly &apos;without KYC&apos;: all operators are required to
              verify their players&apos; identities at some point. What the casinos in this
              selection offer is <strong className="text-ink">deferred KYC</strong>: you can
              deposit, play, and withdraw small amounts without providing documents. Verification is
              triggered beyond a certain threshold (usually €2,000 to €5,000) or in case of unusual
              activity.
            </p>
            <p>
              100% crypto casinos (Stake, BitcoinPenguin) go further: blockchain transactions are
              pseudonymous by nature, enabling deposits and withdrawals without identification for
              moderate amounts. But even these platforms may request verification if you reach high
              thresholds or wish to activate certain VIP perks.
            </p>
            <p>
              Our recommendation: do not see KYC as an obstacle to avoid, but as a protection. A
              casino that asks for your documents to process a €5,000 withdrawal is a casino that{' '}
              <strong className="text-ink">intends to pay</strong>. Prepare your documents in
              advance to avoid any hold-up when you want to withdraw significant winnings.
            </p>
            <h3 className="font-serif text-[17px] font-medium text-ink">
              The AMLD5 framework and European thresholds
            </h3>
            <p>
              The{' '}
              <strong className="text-ink">
                5th European Anti-Money Laundering Directive (AMLD5)
              </strong>
              , in force since January 2020, requires EU-licensed operators to verify player
              identity from €2,000 cumulated over a rolling 30 days. Operators licensed outside the
              EU (Curaçao, Anjouan, Costa Rica) are not bound by this directive and set their own
              threshold, often much higher: typically 2 BTC cumulative at major crypto casinos,
              equating to tens of thousands of euros. This regulatory gap explains most of
              today&apos;s &quot;no-KYC&quot; market: it is structurally tied to offshore
              jurisdictions.
            </p>
            <p>
              For a French player: using an offshore operator with deferred KYC is not an offence.
              The operator bears the regulatory responsibility of not being ANJ-licensed. Deferred
              KYC does not, however, shield you from French tax obligations: recurring winnings
              remain theoretically taxable, and crypto movements are traceable by the tax authority
              regardless of the operator&apos;s KYC posture.
            </p>
            <h3 className="font-serif text-[17px] font-medium text-ink">
              How we test — criteria and methodology
            </h3>
            <p>
              Each operator in this selection was scored on five criteria, weighted in our rating
              grid: <strong className="text-ink">actual KYC threshold</strong> (25%) — read in the
              terms and verified by a test withdrawal above the stated threshold;{' '}
              <strong className="text-ink">effective withdrawal time</strong> (25%) — measured over
              a sample of crypto and fiat withdrawals;{' '}
              <strong className="text-ink">licence and jurisdiction</strong> (20%) — verified
              directly on the regulator&apos;s registry, not just in the footer;{' '}
              <strong className="text-ink">support quality</strong> (15%) — tested in French or
              English before sign-up and after a withdrawal request;{' '}
              <strong className="text-ink">game catalogue and providers</strong> (15%) — number of
              titles, presence of Evolution / Pragmatic / Hacksaw, live casino, originals. Operators
              failing any of the first four criteria are dropped, regardless of marketing
              reputation.
            </p>
          </div>
        )
      }
      faqH2={isFr ? 'Questions fréquentes — Casinos sans KYC' : 'FAQ — No-KYC Casinos'}
      faqItems={isFr ? FAQ_FR : FAQ_EN}
    />
  )
}
