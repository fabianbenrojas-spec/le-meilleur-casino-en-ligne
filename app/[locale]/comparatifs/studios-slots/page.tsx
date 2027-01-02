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
      ? 'Comparatif 12 fournisseurs de slots : RTP moyen, variance, slots référence (2027)'
      : '12 slot providers comparison: average RTP, variance, reference slots (2027)',
    description: isFr
      ? "Comparaison chiffrée des 12 principaux studios de machines à sous : RTP moyen catalogue, variance type, slots de référence, part de marché. NetEnt, Pragmatic, Hacksaw, Nolimit City, Play'n GO, Microgaming, etc."
      : "Figures comparison of the 12 main slot studios: average catalogue RTP, typical variance, reference slots, market share. NetEnt, Pragmatic, Hacksaw, Nolimit City, Play'n GO, Microgaming, etc.",
    alternates: {
      languages: buildHreflang('/comparatifs/studios-slots/', '/comparisons/slot-studios/'),
    },
  }
}

interface Studio {
  name: string
  slug: string
  founded: number
  country: string
  parentCompany?: string
  parentCompanyEn?: string
  catalogSize: string
  avgRtp: string
  avgRtpNumber: number
  variance: 'low' | 'medium' | 'high' | 'mixed'
  referenceSlotsFr: string[]
  referenceSlotsEn: string[]
  marketShare?: string
  marketShareEn?: string
  specialityFr: string
  specialityEn: string
  sourceUrl?: string
}

const STUDIOS: Studio[] = [
  {
    name: 'NetEnt',
    slug: 'netent',
    founded: 1996,
    country: 'Suède',
    parentCompany: 'Evolution AB (rachat 2020)',
    parentCompanyEn: 'Evolution AB (acquired 2020)',
    catalogSize: '~250 slots',
    avgRtp: '96,2 %',
    avgRtpNumber: 96.2,
    variance: 'mixed',
    referenceSlotsFr: [
      'Starburst (RTP 96,1 %) — la slot la plus jouée au monde',
      'Mega Joker (RTP 99 % en mode Supermeter)',
      'Blood Suckers (RTP 98 %)',
      "Gonzo's Quest (RTP 95,97 %)",
    ],
    referenceSlotsEn: [
      'Starburst (96.1% RTP) — the most played slot in the world',
      'Mega Joker (99% RTP in Supermeter mode)',
      'Blood Suckers (98% RTP)',
      "Gonzo's Quest (95.97% RTP)",
    ],
    specialityFr:
      'Slots classiques à forte réputation historique, RTP souvent au-dessus de la moyenne, graphismes sobres et efficaces.',
    specialityEn:
      'Classic slots with strong historical reputation, often above-average RTP, sober and effective graphics.',
    sourceUrl: 'netent.com',
  },
  {
    name: 'Pragmatic Play',
    slug: 'pragmatic-play',
    founded: 2015,
    country: 'Malte',
    catalogSize: '~400 slots + live',
    avgRtp: '96,4 %',
    avgRtpNumber: 96.4,
    variance: 'medium',
    referenceSlotsFr: [
      'Sweet Bonanza (RTP 96,51 %)',
      'Gates of Olympus (RTP 96,5 %)',
      'Big Bass Bonanza (RTP 96,71 %)',
      'Wolf Gold (RTP 96,01 %)',
    ],
    referenceSlotsEn: [
      'Sweet Bonanza (96.51% RTP)',
      'Gates of Olympus (96.5% RTP)',
      'Big Bass Bonanza (96.71% RTP)',
      'Wolf Gold (96.01% RTP)',
    ],
    marketShare: 'Leader de facto du marché offshore FR par volume de jeux actifs',
    marketShareEn: 'De facto leader of the FR offshore market by active game volume',
    specialityFr:
      'Mécaniques pay-anywhere innovantes (Sweet Bonanza), jackpots Megaways, slots avec bonus buy systématique.',
    specialityEn:
      'Innovative pay-anywhere mechanics (Sweet Bonanza), Megaways jackpots, slots with systematic bonus buy.',
    sourceUrl: 'pragmaticplay.com',
  },
  {
    name: 'Hacksaw Gaming',
    slug: 'hacksaw-gaming',
    founded: 2018,
    country: 'Malte',
    catalogSize: '~80 slots',
    avgRtp: '96,2 %',
    avgRtpNumber: 96.2,
    variance: 'high',
    referenceSlotsFr: [
      'Chaos Crew (RTP 96,32 %)',
      'Le Bandit (RTP 96,25 %)',
      'Wanted Dead or a Wild (RTP 96,38 %)',
      'Cash Compass (RTP 96,35 %)',
    ],
    referenceSlotsEn: [
      'Chaos Crew (96.32% RTP)',
      'Le Bandit (96.25% RTP)',
      'Wanted Dead or a Wild (96.38% RTP)',
      'Cash Compass (96.35% RTP)',
    ],
    specialityFr:
      'Slots haute volatilité ciblant les streamers. Max win théoriques souvent 10 000× la mise. Catalogue concentré sur qualité vs quantité.',
    specialityEn:
      'High volatility slots targeting streamers. Theoretical max wins often 10,000× bet. Catalogue focused on quality vs quantity.',
    sourceUrl: 'hacksawgaming.com',
  },
  {
    name: 'Nolimit City',
    slug: 'nolimit-city',
    founded: 2014,
    country: 'Suède',
    parentCompany: 'Evolution AB (rachat 2022)',
    parentCompanyEn: 'Evolution AB (acquired 2022)',
    catalogSize: '~70 slots',
    avgRtp: '96,1 %',
    avgRtpNumber: 96.1,
    variance: 'high',
    referenceSlotsFr: [
      'San Quentin xWays (RTP 96,03 %)',
      'Tombstone RIP (RTP 96,16 %)',
      'Mental (RTP 96,08 %)',
      'Fire in the Hole xBomb (RTP 96,06 %)',
    ],
    referenceSlotsEn: [
      'San Quentin xWays (96.03% RTP)',
      'Tombstone RIP (96.16% RTP)',
      'Mental (96.08% RTP)',
      'Fire in the Hole xBomb (96.06% RTP)',
    ],
    specialityFr:
      'Variance extrême, thèmes sombres (prison, wild west, horreur), mécaniques xWays/xNudge/xBomb brevetées. Slots cultes auprès des streamers crypto.',
    specialityEn:
      'Extreme variance, dark themes (prison, wild west, horror), patented xWays/xNudge/xBomb mechanics. Cult slots among crypto streamers.',
    sourceUrl: 'nolimitcity.com',
  },
  {
    name: "Play'n GO",
    slug: 'playn-go',
    founded: 2005,
    country: 'Suède',
    catalogSize: '~300 slots',
    avgRtp: '96,2 %',
    avgRtpNumber: 96.2,
    variance: 'medium',
    referenceSlotsFr: [
      'Book of Dead (RTP 96,21 %) — la plus populaire du studio',
      'Reactoonz (RTP 96,51 %)',
      'Rise of Olympus (RTP 96,5 %)',
      'Moon Princess (RTP 96,5 %)',
    ],
    referenceSlotsEn: [
      "Book of Dead (96.21% RTP) — the studio's most popular",
      'Reactoonz (96.51% RTP)',
      'Rise of Olympus (96.5% RTP)',
      'Moon Princess (96.5% RTP)',
    ],
    specialityFr:
      'Slots Book of series (Book of Dead, Book of Egypt), cluster pays, optimisation mobile-first. Volume de releases élevé (30-40 nouvelles slots/an).',
    specialityEn:
      'Book of series slots (Book of Dead, Book of Egypt), cluster pays, mobile-first optimisation. High release volume (30-40 new slots/year).',
    sourceUrl: 'playngo.com',
  },
  {
    name: 'Microgaming',
    slug: 'microgaming',
    founded: 1994,
    country: 'Île de Man',
    catalogSize: '~850 slots (multi-studios)',
    avgRtp: '95,9 %',
    avgRtpNumber: 95.9,
    variance: 'mixed',
    referenceSlotsFr: [
      'Mega Moolah (record jackpot 21 M€)',
      'Immortal Romance (RTP 96,86 %)',
      'Thunderstruck II (RTP 96,65 %)',
      'Jurassic Park (RTP 96,67 %)',
    ],
    referenceSlotsEn: [
      'Mega Moolah (record €21M jackpot)',
      'Immortal Romance (96.86% RTP)',
      'Thunderstruck II (96.65% RTP)',
      'Jurassic Park (96.67% RTP)',
    ],
    specialityFr:
      'Pionnier historique (première slot en ligne en 1994). Réseau de jackpots progressifs Mega Moolah. Modèle désormais axé sur agrégation de studios partenaires.',
    specialityEn:
      'Historical pioneer (first online slot in 1994). Mega Moolah progressive jackpot network. Model now focused on partner studio aggregation.',
    sourceUrl: 'microgaming.co.uk',
  },
  {
    name: 'Relax Gaming',
    slug: 'relax-gaming',
    founded: 2010,
    country: 'Malte',
    catalogSize: '~100 slots + agrégation',
    avgRtp: '96,5 %',
    avgRtpNumber: 96.5,
    variance: 'high',
    referenceSlotsFr: [
      'Book of 99 (RTP 99 %) — le plus haut RTP du marché',
      'Money Train 3 (RTP 96,1 %)',
      'Marching Legions (RTP 98,12 %)',
      'Iron Bank (RTP 96,11 %)',
    ],
    referenceSlotsEn: [
      'Book of 99 (99% RTP) — highest RTP on the market',
      'Money Train 3 (96.1% RTP)',
      'Marching Legions (98.12% RTP)',
      'Iron Bank (96.11% RTP)',
    ],
    specialityFr:
      'Mécaniques bonus buy puissantes (Money Train), variance haute, catalogue qui intègre des partenaires (Silverback Gaming, Peter & Sons).',
    specialityEn:
      'Powerful bonus buy mechanics (Money Train), high variance, catalogue integrating partners (Silverback Gaming, Peter & Sons).',
    sourceUrl: 'relax-gaming.com',
  },
  {
    name: 'Push Gaming',
    slug: 'push-gaming',
    founded: 2010,
    country: 'Royaume-Uni',
    catalogSize: '~60 slots',
    avgRtp: '96,3 %',
    avgRtpNumber: 96.3,
    variance: 'high',
    referenceSlotsFr: [
      "Jammin' Jars (RTP 96,83 %)",
      'Razor Shark (RTP 96,7 %)',
      'Fat Rabbit (RTP 96,45 %)',
      'Wild Swarm (RTP 96,38 %)',
    ],
    referenceSlotsEn: [
      "Jammin' Jars (96.83% RTP)",
      'Razor Shark (96.7% RTP)',
      'Fat Rabbit (96.45% RTP)',
      'Wild Swarm (96.38% RTP)',
    ],
    specialityFr:
      'Cluster pays signature, mécaniques Sticky Respin, design premium. Studio boutique à volume réduit mais qualité très haute.',
    specialityEn:
      'Signature cluster pays, Sticky Respin mechanics, premium design. Boutique studio with low volume but very high quality.',
    sourceUrl: 'pushgaming.com',
  },
  {
    name: 'Big Time Gaming',
    slug: 'big-time-gaming',
    founded: 2011,
    country: 'Australie',
    parentCompany: 'Evolution AB (rachat 2021)',
    parentCompanyEn: 'Evolution AB (acquired 2021)',
    catalogSize: '~30 slots',
    avgRtp: '96,3 %',
    avgRtpNumber: 96.3,
    variance: 'high',
    referenceSlotsFr: [
      'Bonanza (RTP 96,0 %) — la slot qui a créé Megaways',
      'Extra Chilli (RTP 96,82 %)',
      'Danger High Voltage (RTP 95,67 %)',
      'Holy Diver (RTP 96,43 %)',
    ],
    referenceSlotsEn: [
      'Bonanza (96.0% RTP) — the slot that created Megaways',
      'Extra Chilli (96.82% RTP)',
      'Danger High Voltage (95.67% RTP)',
      'Holy Diver (96.43% RTP)',
    ],
    specialityFr:
      "Inventeur du mécanisme Megaways (jusqu'à 117 649 façons de gagner), brevet licencié à d'autres studios. Catalogue réduit mais innovation fondamentale.",
    specialityEn:
      'Inventor of the Megaways mechanism (up to 117,649 ways to win), patent licensed to other studios. Reduced catalogue but fundamental innovation.',
    sourceUrl: 'bigtimegaming.com',
  },
  {
    name: 'Yggdrasil Gaming',
    slug: 'yggdrasil',
    founded: 2013,
    country: 'Suède',
    catalogSize: '~180 slots',
    avgRtp: '96,2 %',
    avgRtpNumber: 96.2,
    variance: 'medium',
    referenceSlotsFr: [
      'Vikings Go Berzerk (RTP 96,1 %)',
      'Valley of the Gods (RTP 96,2 %)',
      'Cazino Zeppelin (RTP 96,0 %)',
      'Jokerizer (RTP 98 %)',
    ],
    referenceSlotsEn: [
      'Vikings Go Berzerk (96.1% RTP)',
      'Valley of the Gods (96.2% RTP)',
      'Cazino Zeppelin (96.0% RTP)',
      'Jokerizer (98% RTP)',
    ],
    specialityFr:
      'Thématique nordique et mythologique forte, graphismes 3D léchés. Cohérence éditoriale, série Vikings reconnaissable.',
    specialityEn:
      'Strong Nordic and mythological theming, polished 3D graphics. Editorial consistency, recognisable Vikings series.',
    sourceUrl: 'yggdrasilgaming.com',
  },
  {
    name: 'Thunderkick',
    slug: 'thunderkick',
    founded: 2012,
    country: 'Suède',
    catalogSize: '~60 slots',
    avgRtp: '96,4 %',
    avgRtpNumber: 96.4,
    variance: 'medium',
    referenceSlotsFr: [
      '1429 Uncharted Seas (RTP 98,6 %)',
      'Esqueleto Explosivo 2 (RTP 96,3 %)',
      'Pink Elephants (RTP 96,1 %)',
      'Beat the Beast: Mighty Sphinx (RTP 96,15 %)',
    ],
    referenceSlotsEn: [
      '1429 Uncharted Seas (98.6% RTP)',
      'Esqueleto Explosivo 2 (96.3% RTP)',
      'Pink Elephants (96.1% RTP)',
      'Beat the Beast: Mighty Sphinx (96.15% RTP)',
    ],
    specialityFr:
      'Studio boutique à direction artistique distinctive. RTP souvent au-dessus de la moyenne (98,6 % sur Uncharted Seas). Qualité cinématique.',
    specialityEn:
      'Boutique studio with distinctive art direction. Often above-average RTP (98.6% on Uncharted Seas). Cinematic quality.',
    sourceUrl: 'thunderkick.com',
  },
  {
    name: 'ELK Studios',
    slug: 'elk-studios',
    founded: 2013,
    country: 'Suède',
    catalogSize: '~50 slots',
    avgRtp: '96,2 %',
    avgRtpNumber: 96.2,
    variance: 'medium',
    referenceSlotsFr: [
      'Sam on the Beach (RTP 96,1 %)',
      'Taco Brothers (RTP 96,3 %)',
      'Catch of the Day – Megaways (RTP 96,14 %)',
      'Kaiju (RTP 96,3 %)',
    ],
    referenceSlotsEn: [
      'Sam on the Beach (96.1% RTP)',
      'Taco Brothers (96.3% RTP)',
      'Catch of the Day – Megaways (96.14% RTP)',
      'Kaiju (96.3% RTP)',
    ],
    specialityFr:
      'Studio boutique à forte identité graphique. Système de paris proposant une stratégie de bankroll intégrée (Optimizer, Booster, Leveller, Jumper).',
    specialityEn:
      'Boutique studio with strong graphic identity. Betting system proposing integrated bankroll strategy (Optimizer, Booster, Leveller, Jumper).',
    sourceUrl: 'elk-studios.com',
  },
]

const VARIANCE_LABELS_FR: Record<Studio['variance'], { label: string; color: string }> = {
  low: { label: 'Faible', color: 'text-green' },
  medium: { label: 'Moyenne', color: 'text-amber-600' },
  high: { label: 'Haute', color: 'text-[#C8322B]' },
  mixed: { label: 'Variable', color: 'text-ink-2' },
}

const VARIANCE_LABELS_EN: Record<Studio['variance'], { label: string; color: string }> = {
  low: { label: 'Low', color: 'text-green' },
  medium: { label: 'Medium', color: 'text-amber-600' },
  high: { label: 'High', color: 'text-[#C8322B]' },
  mixed: { label: 'Mixed', color: 'text-ink-2' },
}

export default async function StudiosSlotsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const isFr = locale === 'fr'
  const varianceLabels = isFr ? VARIANCE_LABELS_FR : VARIANCE_LABELS_EN

  const sortedByRtp = [...STUDIOS].sort((a, b) => b.avgRtpNumber - a.avgRtpNumber)

  const BASE_URL =
    process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://www.le-meilleur-casino-en-ligne.fr'

  const schemaItemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isFr ? 'Comparatif fournisseurs de slots 2027' : '2027 Slot Providers Comparison',
    itemListElement: sortedByRtp.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.name,
      url: `${BASE_URL}/comparatifs/studios-slots/#${s.slug}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaItemList) }}
      />
      <Breadcrumbs
        items={[
          { label: isFr ? 'Accueil' : 'Home', href: '/' },
          { label: isFr ? 'Comparatifs' : 'Comparisons', href: '/comparatifs/' },
          { label: isFr ? 'Studios de slots' : 'Slot studios' },
        ]}
      />

      <section className="pb-2 pt-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <div className="mb-4 inline-flex items-center gap-[9px] font-mono text-[11.5px] uppercase tracking-[0.14em] text-green before:h-px before:w-[22px] before:bg-gold before:content-['']">
            {isFr ? '12 studios comparés · 2027' : '12 studios compared · 2027'}
          </div>
          <h1 className="mb-[18px] font-serif text-[clamp(30px,4.2vw,46px)] font-medium leading-[1.05] tracking-[-0.02em] text-ink">
            {isFr ? (
              <>
                Comparatif <em className="italic text-green">fournisseurs de slots</em>
              </>
            ) : (
              <>
                <em className="italic text-green">Slot providers</em> comparison
              </>
            )}
          </h1>
          <p className="m-0 max-w-[72ch] text-[17px] leading-[1.55] text-ink-2">
            {isFr
              ? 'Les 12 studios de machines à sous qui alimentent la quasi-totalité des casinos offshore FR. RTP moyen catalogue, variance type, slots de référence, particularités. Chaque chiffre est sourcé sur la documentation officielle du studio.'
              : "The 12 slot studios powering the vast majority of FR offshore casinos. Average catalogue RTP, typical variance, reference slots, specificities. Every figure sourced on the studio's official documentation."}
          </p>
        </div>
      </section>

      {/* Summary table sorted by RTP */}
      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr
              ? 'Tableau synthétique — trié par RTP moyen décroissant'
              : 'Summary table — sorted by decreasing average RTP'}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse border border-line bg-surface">
              <thead>
                <tr className="bg-bg-sunken text-left">
                  <th className="border-b border-line p-3 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                    {isFr ? 'Studio' : 'Studio'}
                  </th>
                  <th className="border-b border-line p-3 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                    {isFr ? 'RTP moyen' : 'Avg RTP'}
                  </th>
                  <th className="border-b border-line p-3 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                    {isFr ? 'Variance' : 'Variance'}
                  </th>
                  <th className="border-b border-line p-3 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                    {isFr ? 'Catalogue' : 'Catalogue'}
                  </th>
                  <th className="border-b border-line p-3 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                    {isFr ? 'Fondé' : 'Founded'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedByRtp.map((s) => (
                  <tr key={s.slug}>
                    <td className="border-b border-line p-3 text-[14px]">
                      <a href={`#${s.slug}`} className="font-semibold text-ink hover:text-green">
                        {s.name}
                      </a>
                    </td>
                    <td className="border-b border-line p-3 font-mono text-[14px] font-semibold text-green">
                      {s.avgRtp}
                    </td>
                    <td className="border-b border-line p-3 font-mono text-[13px]">
                      <span className={varianceLabels[s.variance].color}>
                        {varianceLabels[s.variance].label}
                      </span>
                    </td>
                    <td className="border-b border-line p-3 text-[13px] text-ink-2">
                      {s.catalogSize}
                    </td>
                    <td className="border-b border-line p-3 font-mono text-[13px] text-ink-3">
                      {s.founded}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-[70ch] text-[13px] leading-[1.55] text-ink-3">
            {isFr
              ? "Le RTP moyen catalogue est une moyenne arithmétique des RTP officiels publiés par le studio sur l'ensemble de son catalogue slots actif. Il est indicatif — chaque slot individuelle peut avoir un RTP très différent (ex : Mega Joker 99 % vs Jurassic Park 96,67 % chez Microgaming)."
              : 'Average catalogue RTP is an arithmetic average of official RTPs published by the studio across its active slot catalogue. Indicative — each individual slot can have a very different RTP (e.g. Mega Joker 99% vs Jurassic Park 96.67% at Microgaming).'}
          </p>
        </div>
      </section>

      {/* Studios detail */}
      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-6 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Les 12 studios en détail' : 'The 12 studios in detail'}
          </h2>
          <div className="space-y-6">
            {STUDIOS.map((s) => (
              <div
                key={s.slug}
                id={s.slug}
                className="scroll-mt-20 rounded-lg border border-line bg-surface p-6"
              >
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[22px] font-semibold text-ink">{s.name}</h3>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] text-ink-3">
                    <span>
                      {isFr ? 'Fondé' : 'Founded'} {s.founded}
                    </span>
                    <span>·</span>
                    <span>{s.country}</span>
                    {(isFr ? s.parentCompany : s.parentCompanyEn) && (
                      <>
                        <span>·</span>
                        <span>{isFr ? s.parentCompany : s.parentCompanyEn}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div>
                    <p className="m-0 font-mono text-[10.5px] uppercase tracking-wider text-ink-3">
                      {isFr ? 'RTP moyen' : 'Avg RTP'}
                    </p>
                    <p className="m-0 font-mono text-[18px] font-bold text-green">{s.avgRtp}</p>
                  </div>
                  <div>
                    <p className="m-0 font-mono text-[10.5px] uppercase tracking-wider text-ink-3">
                      {isFr ? 'Variance' : 'Variance'}
                    </p>
                    <p
                      className={`m-0 font-mono text-[15px] font-semibold ${varianceLabels[s.variance].color}`}
                    >
                      {varianceLabels[s.variance].label}
                    </p>
                  </div>
                  <div>
                    <p className="m-0 font-mono text-[10.5px] uppercase tracking-wider text-ink-3">
                      {isFr ? 'Catalogue' : 'Catalogue'}
                    </p>
                    <p className="m-0 font-mono text-[15px] font-semibold text-ink">
                      {s.catalogSize}
                    </p>
                  </div>
                  {s.sourceUrl && (
                    <div>
                      <p className="m-0 font-mono text-[10.5px] uppercase tracking-wider text-ink-3">
                        {isFr ? 'Site officiel' : 'Official site'}
                      </p>
                      <a
                        href={`https://${s.sourceUrl}`}
                        className="font-mono text-[13px] text-green hover:underline"
                        target="_blank"
                        rel="noopener"
                      >
                        {s.sourceUrl}
                      </a>
                    </div>
                  )}
                </div>
                <p className="mb-4 text-[15px] leading-[1.6] text-ink-2">
                  <strong className="text-ink">{isFr ? 'Spécialité : ' : 'Speciality: '}</strong>
                  {isFr ? s.specialityFr : s.specialityEn}
                </p>
                {(isFr ? s.marketShare : s.marketShareEn) && (
                  <p className="bg-gold/10 mb-4 rounded-md p-3 text-[13.5px] leading-[1.55] text-ink-2">
                    <strong className="text-ink">
                      {isFr ? 'Position marché : ' : 'Market position: '}
                    </strong>
                    {isFr ? s.marketShare : s.marketShareEn}
                  </p>
                )}
                <div>
                  <p className="mb-2 font-mono text-[10.5px] uppercase tracking-wider text-ink-3">
                    {isFr ? 'Slots de référence' : 'Reference slots'}
                  </p>
                  <ul className="m-0 list-none space-y-1 pl-0 text-[14px] leading-[1.55] text-ink-2">
                    {(isFr ? s.referenceSlotsFr : s.referenceSlotsEn).map((slot, i) => (
                      <li key={i} className="before:mr-2 before:text-green before:content-['→']">
                        {slot}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr
              ? 'Comment choisir son studio selon son profil'
              : 'How to choose your studio based on profile'}
          </h2>
          <div className="max-w-[72ch] space-y-4 text-[15.5px] leading-[1.7] text-ink-2">
            {isFr ? (
              <>
                <p>
                  <strong className="text-ink">Profil &quot;RTP optimal&quot;</strong> : privilégier
                  Relax Gaming (Book of 99 à 99 %), NetEnt (Mega Joker 99 %, Blood Suckers 98 %),
                  Thunderkick (1429 Uncharted Seas 98,6 %). Le RTP moyen catalogue est un indicateur
                  — filtrez toujours sur les slots individuelles les mieux notées.
                </p>
                <p>
                  <strong className="text-ink">
                    Profil &quot;variance haute + gros multiplicateurs&quot;
                  </strong>{' '}
                  : Nolimit City (San Quentin xWays, Tombstone RIP), Hacksaw Gaming (Chaos Crew,
                  Wanted Dead or a Wild), Relax Gaming (Money Train 3). Budget significatif
                  obligatoire — 80 % de spins sans gain avant un gros hit.
                </p>
                <p>
                  <strong className="text-ink">
                    Profil &quot;découverte + qualité graphique&quot;
                  </strong>{' '}
                  : Push Gaming (Jammin&apos; Jars), Yggdrasil (Vikings Go Berzerk), ELK Studios
                  (Sam on the Beach), Thunderkick. Catalogues plus réduits mais qualité très
                  homogène.
                </p>
                <p>
                  <strong className="text-ink">
                    Profil &quot;transformer un bonus avec wager&quot;
                  </strong>{' '}
                  : NetEnt (Blood Suckers 98 %, Starburst variance faible), Play&apos;n GO (Book of
                  Dead), Pragmatic (Sweet Bonanza). Variance moyenne à faible = solde plus stable
                  pendant le wager.
                </p>
                <p>
                  <strong className="text-ink">Profil &quot;volume pur + mainstream&quot;</strong> :
                  Pragmatic Play (400+ slots, leader volume), Microgaming (850+ via agrégation),
                  Play&apos;n GO (300+). Vous trouverez toujours une nouveauté à tester sans sortir
                  du catalogue de ces studios.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong className="text-ink">&quot;Optimal RTP&quot; profile</strong>: prioritise
                  Relax Gaming (Book of 99 at 99%), NetEnt (Mega Joker 99%, Blood Suckers 98%),
                  Thunderkick (1429 Uncharted Seas 98.6%). Average catalogue RTP is an indicator —
                  always filter on best-rated individual slots.
                </p>
                <p>
                  <strong className="text-ink">
                    &quot;High variance + big multipliers&quot; profile
                  </strong>
                  : Nolimit City (San Quentin xWays, Tombstone RIP), Hacksaw Gaming (Chaos Crew,
                  Wanted Dead or a Wild), Relax Gaming (Money Train 3). Significant budget mandatory
                  — 80% of spins without win before a big hit.
                </p>
                <p>
                  <strong className="text-ink">
                    &quot;Discovery + graphic quality&quot; profile
                  </strong>
                  : Push Gaming (Jammin&apos; Jars), Yggdrasil (Vikings Go Berzerk), ELK Studios
                  (Sam on the Beach), Thunderkick. Smaller catalogues but very homogeneous quality.
                </p>
                <p>
                  <strong className="text-ink">
                    &quot;Convert a bonus with wager&quot; profile
                  </strong>
                  : NetEnt (Blood Suckers 98%, low variance Starburst), Play&apos;n GO (Book of
                  Dead), Pragmatic (Sweet Bonanza). Medium to low variance = more stable balance
                  during wagering.
                </p>
                <p>
                  <strong className="text-ink">&quot;Pure volume + mainstream&quot; profile</strong>
                  : Pragmatic Play (400+ slots, volume leader), Microgaming (850+ via aggregation),
                  Play&apos;n GO (300+). You will always find a novelty to test without leaving
                  these studios&apos; catalogue.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="bg-bg-sunken py-10">
        <div className="mx-auto max-w-site px-[18px] md:px-8">
          <h2 className="mb-5 font-serif text-[clamp(22px,2.8vw,30px)] font-medium tracking-[-0.015em] text-ink">
            {isFr ? 'Sources et méthodologie' : 'Sources and methodology'}
          </h2>
          <div className="max-w-[72ch] space-y-4 text-[15px] leading-[1.6] text-ink-2">
            {isFr ? (
              <>
                <p>
                  <strong className="text-ink">Sources primaires</strong> : sites officiels des
                  studios (liens cités dans chaque fiche), whitepapers produits, fiches slots
                  officielles. Pour les RTP spécifiques à chaque slot, la référence est toujours
                  l&apos;infobulle ℹ intégrée dans le jeu sur le casino.
                </p>
                <p>
                  <strong className="text-ink">Sources secondaires</strong> : bases de données
                  indépendantes SlotCatalog, SlotsJudge, Casino Guru (qui agrègent les RTP officiels
                  avec sourcing croisé). Données Evolution AB issues des rapports annuels publics
                  (cotée Nasdaq Stockholm, ticker EVO.ST).
                </p>
                <p>
                  <strong className="text-ink">Méthodologie RTP moyen catalogue</strong> : moyenne
                  arithmétique des RTP officiels publiés par le studio sur ses slots actives, hors
                  versions modifiées proposées par certains opérateurs (certains studios distribuent
                  plusieurs versions du même jeu avec des RTP différents — 96,1 %, 94,0 %, 91,0 %
                  sur Starburst par exemple). Le chiffre retenu est toujours la version RTP la plus
                  haute disponible.
                </p>
                <p>
                  <strong className="text-ink">Certifications d&apos;audit</strong> : tous les
                  studios cités sont certifiés par au moins un organisme indépendant — eCOGRA (UK),
                  iTech Labs (AU), GLI (US), ou équivalents européens. Ces certifications sont
                  renouvelées annuellement et visibles dans le pied de page de chaque slot.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong className="text-ink">Primary sources</strong>: official studio sites
                  (links cited in each fiche), product whitepapers, official slot data sheets. For
                  RTPs specific to each slot, the reference is always the ℹ tooltip embedded in the
                  game on the casino.
                </p>
                <p>
                  <strong className="text-ink">Secondary sources</strong>: independent databases
                  SlotCatalog, SlotsJudge, Casino Guru (which aggregate official RTPs with
                  cross-sourcing). Evolution AB data from public annual reports (listed on Nasdaq
                  Stockholm, ticker EVO.ST).
                </p>
                <p>
                  <strong className="text-ink">Average catalogue RTP methodology</strong>:
                  arithmetic mean of official RTPs published by the studio on its active slots,
                  excluding modified versions offered by some operators (some studios distribute
                  several versions of the same game with different RTPs — 96.1%, 94.0%, 91.0% on
                  Starburst for example). The figure retained is always the highest RTP version
                  available.
                </p>
                <p>
                  <strong className="text-ink">Audit certifications</strong>: all cited studios are
                  certified by at least one independent organisation — eCOGRA (UK), iTech Labs (AU),
                  GLI (US), or European equivalents. These certifications are renewed annually and
                  visible in the footer of each slot.
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
