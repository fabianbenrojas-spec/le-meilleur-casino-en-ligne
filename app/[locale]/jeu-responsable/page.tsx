import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { SelfTest } from '@/components/review/self-test'
import type { Locale } from '@/i18n/routing'
import { buildHreflang } from '@/lib/i18n/routes'

// ⚠️ ZERO affiliate CTA on this page — editorial ethics + EEAT requirement

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const isEn = (locale as string) === 'en'
  return {
    title: isEn
      ? 'Responsible Gambling — Help & Tools'
      : "Jeu responsable : reconnaître les risques et trouver de l'aide",
    description: isEn
      ? 'Recognise the signs, set limits, self-exclude and find free help. GamCare · BeGambleAware · 18+'
      : "Le jeu doit rester un plaisir. Reconnaître les signes d'une pratique à risque, fixer des limites et trouver de l'aide gratuite. 09 74 75 13 13.",
    alternates: { languages: buildHreflang('/jeu-responsable/', '/responsible-gambling/') },
    robots: { index: true, follow: true },
  }
}

const warningSigns = [
  'Vous essayez de « rattraper » vos pertes en jouant davantage',
  'Le jeu interfère avec votre travail, famille ou vie sociale',
  "Vous empruntez de l'argent pour jouer",
  'Vous mentez sur le montant ou la fréquence de vos sessions',
  "Vous jouez pour échapper au stress ou à l'anxiété",
  "Vous ressentez de l'irritabilité quand vous ne jouez pas",
]

const tools = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-[22px] w-[22px]"
        aria-hidden
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
    title: 'Limites de dépôt',
    desc: 'Tous les opérateurs sous licence sont tenus de proposer des limites de dépôt quotidiennes, hebdomadaires ou mensuelles. Activez-les dès votre inscription.',
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-[22px] w-[22px]"
        aria-hidden
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'Limites de temps de jeu',
    desc: 'Définissez une durée de session maximale. Une alarme vous alertera — et il est possible de vous forcer à prendre une pause.',
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-[22px] w-[22px]"
        aria-hidden
      >
        <path d="M18 6L6 18M6 6l12 12" />
      </svg>
    ),
    title: 'Auto-exclusion',
    desc: "Demandez votre auto-exclusion directement sur le site du casino. En France, vous pouvez aussi vous inscrire sur le registre national de l'ANJ pour l'exclusion multi-opérateurs.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-[22px] w-[22px]"
        aria-hidden
      >
        <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />
      </svg>
    ),
    title: 'Réalité vérifiée',
    desc: 'Les casinos légaux affichent vos pertes et gains en temps réel. Consultez régulièrement votre historique pour avoir une vision objective de votre pratique.',
  },
]

const resources = [
  {
    org: 'Joueurs Info Service',
    flag: 'France · Gratuit',
    contact: '09 74 75 13 13',
    contactHref: 'tel:0974751313',
    desc: "Ligne d'écoute professionnelle, disponible 8h–2h, 7j/7. Appel non surtaxé, confidentiel. Service public français géré par Santé publique France.",
  },
  {
    org: 'Joueurs-Info-Service.fr',
    flag: 'France · En ligne',
    contact: 'joueurs-info-service.fr',
    contactHref: 'https://www.joueurs-info-service.fr',
    desc: 'Tchat en ligne, auto-évaluation, espace de parole anonyme et ressources pour les proches. Site officiel du service public français.',
  },
  {
    org: 'ANJ — Auto-exclusion nationale',
    flag: 'France · Officiel',
    contact: 'anj.fr/auto-exclusion',
    contactHref: 'https://anj.fr/auto-exclusion',
    desc: "Fichier FINIADA : une demande d'exclusion s'applique automatiquement à tous les opérateurs agréés français (Winamax, Betclic, Unibet, PMU, PokerStars…) depuis déc. 2026.",
  },
  {
    org: 'Adictel',
    flag: 'France · Gratuit 24/7',
    contact: '0 805 020 100',
    contactHref: 'tel:0805020100',
    desc: 'Assistance téléphonique 24h/24 et 7j/7, gratuite et anonyme. Soutien psychologique et orientation vers des structures de soins spécialisées.',
  },
  {
    org: 'SOS Joueurs',
    flag: 'France · Associatif',
    contact: 'sosjoueurs.org',
    contactHref: 'https://www.sosjoueurs.org',
    desc: 'Association loi 1901, assistance gratuite et confidentielle. Entretiens téléphoniques, groupes de parole, accompagnement juridique pour surendettement.',
  },
  {
    org: 'CRJE Marmottan',
    flag: 'Paris · Consultation',
    contact: 'hopital-marmottan.fr',
    contactHref: 'https://www.hopital-marmottan.fr',
    desc: 'Centre de Référence sur le Jeu Excessif, hôpital Marmottan (Paris). Consultations hospitalières spécialisées, équipe médicale pluridisciplinaire.',
  },
  {
    org: 'EPIS Belgique',
    flag: 'Belgique · Officiel',
    contact: 'gamingcommission.be',
    contactHref:
      'https://www.gamingcommission.be/fr/commission-des-jeux-de-hasard/protection-des-joueurs/epis',
    desc: "Fichier d'exclusion belge géré par la Commission des jeux de hasard. Exclusion automatique de tous les casinos et sites de jeux belges.",
  },
  {
    org: 'PGSI (Suisse)',
    flag: 'Suisse · Officiel',
    contact: '0800 801 381',
    contactHref: 'tel:0800801381',
    desc: "Programme Intercantonal de Lutte contre la Dépendance au Jeu. Ligne d'aide gratuite, 7j/7 de 7h à 23h. Site officiel : sos-jeu.ch.",
  },
  {
    org: 'GamCare',
    flag: 'Royaume-Uni · 24h/24',
    contact: '0808 8020 133',
    contactHref: 'tel:08088020133',
    desc: 'Conseil, soutien et traitement 24h/24. Ligne nationale anglaise. Opère également un réseau national de conseillers et de groupes de soutien.',
  },
  {
    org: 'BeGambleAware',
    flag: 'Royaume-Uni · En ligne',
    contact: 'begambleaware.org',
    contactHref: 'https://www.begambleaware.org',
    desc: 'Information, conseils et orientation vers des services de traitement spécialisés. Financé par la National Gambling Treatment Service.',
  },
  {
    org: 'GAMSTOP',
    flag: 'Royaume-Uni · Exclusion',
    contact: 'gamstop.co.uk',
    contactHref: 'https://www.gamstop.co.uk',
    desc: "Fichier d'exclusion national britannique. Une demande d'exclusion s'applique à tous les opérateurs UKGC simultanément (5 ans, durée renouvelable).",
  },
  {
    org: 'Gambling Therapy',
    flag: 'International · Multilingue',
    contact: 'gamblingtherapy.org',
    contactHref: 'https://www.gamblingtherapy.org',
    desc: "Service d'aide international gratuit, disponible dans plus de 12 langues dont le français. Forum, tchat, ressources pour joueurs et proches.",
  },
  {
    org: 'Gamblers Anonymous France',
    flag: 'France · Réunions',
    contact: 'gamblersanonymous.fr',
    contactHref: 'https://www.gamblersanonymous.fr',
    desc: 'Association basée sur le programme des 12 étapes. Réunions hebdomadaires dans plusieurs villes françaises (Paris, Lyon, Marseille, Bordeaux…). Gratuit et anonyme.',
  },
]

const selfExclusionSteps = [
  {
    step: 1,
    title: 'Auto-exclusion unique chez un opérateur ANJ agréé',
    body: "Sur les opérateurs français agréés ANJ (Winamax, Betclic, Unibet, PMU, PokerStars…), l'auto-exclusion se demande directement depuis votre espace joueur (menu Paramètres > Jeu responsable > Auto-exclusion). Durée minimale : 7 jours. Durée maximale illimitée. Irréversible pendant la période choisie.",
  },
  {
    step: 2,
    title: 'Auto-exclusion inter-opérateurs ANJ (fichier FINIADA)',
    body: "Depuis la délibération ANJ de décembre 2026, une demande d'auto-exclusion enregistrée dans le fichier FINIADA s'applique automatiquement à tous les opérateurs agréés français simultanément. Demande à effectuer sur anj.fr ou par courrier recommandé. Durée : 3 ans minimum, renouvelable.",
  },
  {
    step: 3,
    title: 'Interdiction volontaire de jeu (fichier élargi)',
    body: "Procédure officielle française permettant l'interdiction de tous les jeux (casinos terrestres + sites ANJ + points de vente FDJ/PMU). Demande à déposer en préfecture ou via la plateforme en ligne du Ministère de l'Intérieur. Durée : 3 ans minimum. Effet plus large que l'auto-exclusion ANJ.",
  },
  {
    step: 4,
    title: 'Exclusion sur les opérateurs offshore',
    body: "Les opérateurs offshore (Stake, BC.Game, Casinozer, Crésus, Lucky8…) ne sont pas dans le fichier FINIADA. L'exclusion doit être demandée opérateur par opérateur via leur propre système. Tous les opérateurs sérieux proposent cette fonctionnalité dans les paramètres du compte. Durée et réversibilité variables selon l'opérateur.",
  },
  {
    step: 5,
    title: 'Blocage des paiements côté banque',
    body: "Plusieurs banques françaises (Monabanq, Crédit Mutuel, certaines néobanques) proposent un blocage des paiements vers les opérateurs de jeux depuis votre application bancaire. Solution complémentaire à l'auto-exclusion, particulièrement efficace car elle bloque à la source. À activer depuis votre espace client en ligne.",
  },
]

export default async function JeuResponsablePage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  void params // params typed but locale not yet used — EN variant in Phase 7+

  return (
    <>
      <Breadcrumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Jeu responsable' }]} />

      {/* Hero */}
      <section className="pb-2 pt-11">
        <div className="mx-auto max-w-[820px] px-[18px] md:px-8">
          <div className="mb-4 inline-flex items-center gap-[9px] font-mono text-[11.5px] uppercase tracking-[0.13em] text-green before:h-px before:w-[22px] before:bg-gold before:content-['']">
            Bien-être des joueurs
          </div>
          <h1 className="mb-[18px] font-serif text-[clamp(34px,5vw,54px)] font-medium leading-[1.05] tracking-[-0.022em] text-ink">
            Le jeu doit rester un plaisir.
          </h1>
          <p className="m-0 text-[20px] leading-[1.6] text-ink-2">
            Si vous vous sentez dépassé par votre pratique du jeu, vous n&apos;êtes pas seul. Des
            ressources gratuites et confidentielles existent pour vous aider.
          </p>

          {/* Helpline card */}
          <div className="mt-[30px] flex flex-wrap items-center gap-6 rounded-lg border border-l-[5px] border-[color-mix(in_srgb,var(--red)_28%,var(--line))] border-l-red bg-surface p-[24px_28px] shadow-2">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-red-50 text-red">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-7 w-7"
                aria-hidden
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.9 19.9 0 0 1 2 4.1 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7 12.8 12.8 0 0 0 .7 2.8 2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.1a2 2 0 0 1 2.1-.5c.9.4 1.9.6 2.9.7A2 2 0 0 1 22 17z" />
              </svg>
            </div>
            <div className="min-w-[220px] flex-1">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.08em] text-red-ink">
                Joueurs Info Service — France
              </p>
              <a
                href="tel:0974751313"
                className="block font-serif text-[32px] font-semibold leading-none tracking-[-0.01em] text-ink hover:text-red"
              >
                09 74 75 13 13
              </a>
              <p className="mt-1.5 text-[13px] text-ink-3">
                Appel gratuit et confidentiel · 8h–2h · 7j/7
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Warning signs */}
      <section className="py-[26px]">
        <div className="mx-auto max-w-[900px] px-[18px] md:px-8">
          <h2 className="mb-2 font-serif text-[clamp(26px,3.4vw,34px)] font-medium leading-tight tracking-[-0.016em] text-ink">
            Signaux d&apos;alerte à reconnaître
          </h2>
          <p className="mb-[22px] max-w-[70ch] text-[16.5px] leading-[1.6] text-ink-2">
            Ces comportements ne signifient pas forcément une dépendance, mais méritent une
            attention particulière.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {warningSigns.map((sign, i) => (
              <div
                key={i}
                className="flex items-start gap-[13px] rounded border border-line bg-surface p-[15px_17px] shadow-1"
              >
                <span className="mt-px grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-red-50 text-[13px] font-extrabold text-red">
                  !
                </span>
                <span className="text-[14.5px] leading-[1.45] text-ink-2">{sign}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="bg-bg-sunken py-[26px]">
        <div className="mx-auto max-w-[900px] px-[18px] md:px-8">
          <h2 className="mb-2 font-serif text-[clamp(26px,3.4vw,34px)] font-medium leading-tight tracking-[-0.016em] text-ink">
            Outils à votre disposition
          </h2>
          <p className="mb-[22px] max-w-[70ch] text-[16.5px] leading-[1.6] text-ink-2">
            Tous les opérateurs responsables proposent ces outils — n&apos;hésitez pas à les
            utiliser dès le départ.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tools.map((tool) => (
              <div
                key={tool.title}
                className="rounded-lg border border-line bg-surface p-[22px] shadow-1"
              >
                <div className="mb-[14px] grid h-11 w-11 place-items-center rounded-[11px] bg-green-50 text-green">
                  {tool.icon}
                </div>
                <h3 className="mb-[6px] font-serif text-[19px] font-semibold text-ink">
                  {tool.title}
                </h3>
                <p className="m-0 text-[14px] leading-[1.55] text-ink-2">{tool.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Self-test */}
      <section className="py-[26px]">
        <div className="mx-auto max-w-[900px] px-[18px] md:px-8">
          <h2 className="mb-2 font-serif text-[clamp(26px,3.4vw,34px)] font-medium leading-tight tracking-[-0.016em] text-ink">
            Auto-évaluation
          </h2>
          <p className="mb-[22px] max-w-[70ch] text-[16.5px] leading-[1.6] text-ink-2">
            3 questions pour faire le point sur votre pratique. Vos réponses ne sont jamais
            enregistrées.
          </p>
          <SelfTest />
        </div>
      </section>

      {/* Self-exclusion procedures */}
      <section className="py-[26px]">
        <div className="mx-auto max-w-[900px] px-[18px] md:px-8">
          <h2 className="mb-2 font-serif text-[clamp(26px,3.4vw,34px)] font-medium leading-tight tracking-[-0.016em] text-ink">
            Procédure d&apos;auto-exclusion étape par étape
          </h2>
          <p className="mb-[22px] max-w-[70ch] text-[16.5px] leading-[1.6] text-ink-2">
            L&apos;auto-exclusion est l&apos;outil le plus efficace pour couper l&apos;accès au jeu
            pendant une période fixée. En France, cinq niveaux d&apos;exclusion sont possibles, du
            plus ciblé (un opérateur) au plus large (tous les jeux, tous les canaux).
          </p>
          <div className="space-y-4">
            {selfExclusionSteps.map((s) => (
              <div
                key={s.step}
                className="flex gap-4 rounded-lg border border-line bg-surface p-[22px] shadow-1"
              >
                <div className="bg-green/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-[14px] font-bold text-green">
                  {s.step}
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 font-serif text-[18px] font-semibold text-ink">{s.title}</h3>
                  <p className="m-0 text-[14.5px] leading-[1.6] text-ink-2">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg border border-amber-400/40 bg-amber-50/50 p-4 text-[13.5px] leading-[1.55] text-ink-2 dark:bg-amber-900/10">
            <strong className="text-ink">Rappel</strong> : l&apos;auto-exclusion est irréversible
            pendant la période choisie chez tous les opérateurs sérieux. C&apos;est une
            caractéristique, pas un défaut — l&apos;irréversibilité est ce qui rend l&apos;outil
            réellement efficace dans les moments de tentation.
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="bg-bg-sunken py-[26px]">
        <div className="mx-auto max-w-[900px] px-[18px] md:px-8">
          <h2 className="mb-2 font-serif text-[clamp(26px,3.4vw,34px)] font-medium leading-tight tracking-[-0.016em] text-ink">
            Ressources d&apos;aide
          </h2>
          <p className="mb-[22px] max-w-[70ch] text-[16.5px] leading-[1.6] text-ink-2">
            13 organisations officielles et associatives proposent un accompagnement professionnel
            et confidentiel, gratuit. France, Belgique, Suisse, Royaume-Uni et international.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {resources.map((res) => (
              <div
                key={res.org}
                className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-[22px] shadow-1"
              >
                <p className="font-serif text-[19px] font-semibold text-ink">{res.org}</p>
                <p className="font-mono text-[11px] text-ink-3">{res.flag}</p>
                <p className="flex-1 text-[13.5px] leading-[1.5] text-ink-2">{res.desc}</p>
                <a
                  href={res.contactHref}
                  className="mt-auto text-[15px] font-bold text-green hover:underline"
                >
                  {res.contact}
                </a>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[70ch] text-[13.5px] leading-[1.55] text-ink-3">
            Liste non exhaustive. Pour trouver une structure près de chez vous, consultez
            l&apos;annuaire national des consultations jeu excessif sur{' '}
            <a
              href="https://www.joueurs-info-service.fr"
              className="text-green underline"
              target="_blank"
              rel="noopener"
            >
              joueurs-info-service.fr
            </a>
            . En cas de détresse psychologique, le 3114 (numéro national de prévention du suicide)
            est disponible 24h/24, gratuit et confidentiel.
          </p>
        </div>
      </section>
    </>
  )
}
