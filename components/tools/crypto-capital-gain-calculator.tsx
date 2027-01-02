'use client'

import { useMemo, useState } from 'react'

interface CryptoCapitalGainCalculatorProps {
  locale: 'fr' | 'en'
}

interface Cession {
  id: string
  label: string
  prixCession: number
}

const THRESHOLD_EXEMPTION = 305 // € — seuil d'exonération annuel (art. 150 VH bis)
const PFU_RATE = 0.3 // 30 % (12,8 % IR + 17,2 % PS)
const IR_PART = 0.128
const PS_PART = 0.172

function fmt(n: number, digits = 0): string {
  return n.toLocaleString('fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

function uid(): string {
  return Math.random().toString(36).slice(2, 10)
}

export function CryptoCapitalGainCalculator({ locale }: CryptoCapitalGainCalculatorProps) {
  const isFr = locale === 'fr'

  const [prixTotalAcquisition, setPrixTotalAcquisition] = useState<number>(30000)
  const [valeurPortefeuille, setValeurPortefeuille] = useState<number>(50000)
  const [cessions, setCessions] = useState<Cession[]>([
    { id: uid(), label: isFr ? 'Cession 1' : 'Cession 1', prixCession: 5000 },
  ])

  const results = useMemo(() => {
    const safePTA = Math.max(0, prixTotalAcquisition)
    const safeVGP = Math.max(0.01, valeurPortefeuille)

    const cessionsDetaillees = cessions.map((c) => {
      const pc = Math.max(0, c.prixCession)
      // Formule art. 150 VH bis : PV = PC - (PTA × PC / VGP)
      const prorataCout = (safePTA * pc) / safeVGP
      const plusValue = pc - prorataCout
      return {
        id: c.id,
        label: c.label,
        prixCession: pc,
        prorataCout,
        plusValue,
      }
    })

    const totalCessions = cessionsDetaillees.reduce((s, c) => s + c.prixCession, 0)
    const totalPlusValue = cessionsDetaillees.reduce((s, c) => s + c.plusValue, 0)
    const exonere = totalCessions < THRESHOLD_EXEMPTION
    const impotTotal = exonere || totalPlusValue <= 0 ? 0 : totalPlusValue * PFU_RATE
    const partIR = exonere || totalPlusValue <= 0 ? 0 : totalPlusValue * IR_PART
    const partPS = exonere || totalPlusValue <= 0 ? 0 : totalPlusValue * PS_PART
    const netApresImpot = totalCessions - impotTotal

    return {
      cessionsDetaillees,
      totalCessions,
      totalPlusValue,
      exonere,
      impotTotal,
      partIR,
      partPS,
      netApresImpot,
    }
  }, [cessions, prixTotalAcquisition, valeurPortefeuille])

  const updateCession = (id: string, field: keyof Omit<Cession, 'id'>, value: string | number) => {
    setCessions((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)))
  }

  const addCession = () => {
    setCessions((prev) => [
      ...prev,
      {
        id: uid(),
        label: isFr ? `Cession ${prev.length + 1}` : `Cession ${prev.length + 1}`,
        prixCession: 1000,
      },
    ])
  }

  const removeCession = (id: string) => {
    setCessions((prev) => (prev.length > 1 ? prev.filter((c) => c.id !== id) : prev))
  }

  const labels = isFr
    ? {
        portefeuille: 'Votre portefeuille crypto',
        pta: "Prix total d'acquisition (€)",
        ptaHint: 'Somme de tous vos achats crypto en euro, fiat et frais inclus',
        vgp: 'Valeur globale du portefeuille à la cession (€)',
        vgpHint: 'Valeur totale en euro de votre portefeuille crypto au moment des cessions',
        cessions: "Cessions imposables de l'année",
        cessionsHint:
          'Une cession est toute conversion crypto → fiat, crypto → crypto, ou dépense en crypto (incluant dépôts/retraits sur un casino crypto). Ajoutez une ligne par cession.',
        cessionLabel: 'Libellé',
        cessionAmount: 'Prix de cession (€)',
        addCession: '+ Ajouter une cession',
        results: 'Calcul fiscal',
        totalCessions: "Total des cessions de l'année",
        totalPlusValue: 'Plus-value imposable',
        exonere: 'Exonéré — total sous seuil 305 €',
        impotTotal: 'Impôt PFU 30 %',
        partIR: 'dont Impôt sur le revenu (12,8 %)',
        partPS: 'dont Prélèvements sociaux (17,2 %)',
        netApresImpot: 'Net après impôt',
        disclaimer:
          "Ce calculateur applique la formule officielle de l'article 150 VH bis du Code général des impôts. Il ne se substitue pas à un conseil fiscal professionnel — pour une situation complexe (plusieurs années, moins-values à imputer, activité de trading régulière), consulter un expert-comptable. Les cessions à déclarer via le formulaire 2086 sont à inscrire dans votre déclaration annuelle de revenus.",
      }
    : {
        portefeuille: 'Your crypto portfolio',
        pta: 'Total acquisition price (€)',
        ptaHint: 'Sum of all your crypto purchases in euros, fiat and fees included',
        vgp: 'Global portfolio value at cession (€)',
        vgpHint: 'Total value in euros of your crypto portfolio at the time of cessions',
        cessions: 'Taxable cessions for the year',
        cessionsHint:
          'A cession is any crypto → fiat, crypto → crypto conversion, or crypto expenditure (including deposits/withdrawals on a crypto casino). Add one row per cession.',
        cessionLabel: 'Label',
        cessionAmount: 'Cession price (€)',
        addCession: '+ Add a cession',
        results: 'Tax calculation',
        totalCessions: 'Total cessions for the year',
        totalPlusValue: 'Taxable capital gain',
        exonere: 'Exempt — total below €305 threshold',
        impotTotal: '30% PFU tax',
        partIR: 'of which Income tax (12.8%)',
        partPS: 'of which Social contributions (17.2%)',
        netApresImpot: 'Net after tax',
        disclaimer:
          'This calculator applies the official formula of article 150 VH bis of the French General Tax Code. It does not replace professional tax advice — for a complex situation (multiple years, losses to offset, regular trading activity), consult a chartered accountant. Cessions to declare via form 2086 should be filed in your annual income tax return.',
      }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Portfolio */}
        <div className="rounded-lg border border-line bg-surface p-6">
          <h3 className="mb-5 font-serif text-[18px] font-semibold text-ink">
            {labels.portefeuille}
          </h3>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {labels.pta}
              </label>
              <input
                type="number"
                value={prixTotalAcquisition}
                onChange={(e) => setPrixTotalAcquisition(Number(e.target.value))}
                min={0}
                step={100}
                className="w-full rounded-md border border-line bg-bg-sunken px-3 py-2 font-mono text-[15px] text-ink focus:border-green focus:outline-none"
              />
              <p className="mt-1 text-[12px] leading-[1.4] text-ink-3">{labels.ptaHint}</p>
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {labels.vgp}
              </label>
              <input
                type="number"
                value={valeurPortefeuille}
                onChange={(e) => setValeurPortefeuille(Number(e.target.value))}
                min={0}
                step={100}
                className="w-full rounded-md border border-line bg-bg-sunken px-3 py-2 font-mono text-[15px] text-ink focus:border-green focus:outline-none"
              />
              <p className="mt-1 text-[12px] leading-[1.4] text-ink-3">{labels.vgpHint}</p>
            </div>
          </div>
        </div>

        {/* Cessions */}
        <div className="rounded-lg border border-line bg-surface p-6">
          <h3 className="mb-2 font-serif text-[18px] font-semibold text-ink">{labels.cessions}</h3>
          <p className="mb-4 text-[12.5px] leading-[1.5] text-ink-3">{labels.cessionsHint}</p>
          <div className="space-y-3">
            {cessions.map((c) => (
              <div key={c.id} className="flex items-end gap-2">
                <div className="flex-1">
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-3">
                    {labels.cessionLabel}
                  </label>
                  <input
                    type="text"
                    value={c.label}
                    onChange={(e) => updateCession(c.id, 'label', e.target.value)}
                    className="w-full rounded-md border border-line bg-bg-sunken px-3 py-2 text-[13px] text-ink focus:border-green focus:outline-none"
                  />
                </div>
                <div className="w-32">
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-ink-3">
                    {labels.cessionAmount}
                  </label>
                  <input
                    type="number"
                    value={c.prixCession}
                    onChange={(e) => updateCession(c.id, 'prixCession', Number(e.target.value))}
                    min={0}
                    step={100}
                    className="w-full rounded-md border border-line bg-bg-sunken px-3 py-2 font-mono text-[13px] text-ink focus:border-green focus:outline-none"
                  />
                </div>
                <button
                  onClick={() => removeCession(c.id)}
                  disabled={cessions.length <= 1}
                  className="mb-[1px] rounded-md border border-line bg-surface px-2 py-2 text-ink-3 hover:border-[#C8322B] hover:text-[#C8322B] disabled:opacity-30 disabled:hover:border-line disabled:hover:text-ink-3"
                  aria-label={isFr ? 'Supprimer' : 'Remove'}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={addCession}
            className="mt-4 rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-green hover:border-green"
          >
            {labels.addCession}
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="border-green/30 bg-green/5 rounded-lg border p-6">
        <h3 className="mb-5 font-serif text-[18px] font-semibold text-ink">{labels.results}</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-3">
            {results.cessionsDetaillees.length > 1 &&
              results.cessionsDetaillees.map((c) => (
                <div key={c.id} className="text-[13px]">
                  <p className="m-0 text-ink-3">{c.label}</p>
                  <p className="m-0 font-mono text-ink-2">
                    {fmt(c.prixCession)} € →{' '}
                    <span className={c.plusValue >= 0 ? 'text-green' : 'text-[#C8322B]'}>
                      {c.plusValue >= 0 ? '+' : ''}
                      {fmt(c.plusValue)} €
                    </span>
                  </p>
                </div>
              ))}
          </div>
          <div className="space-y-3">
            <ResultLine label={labels.totalCessions} value={`${fmt(results.totalCessions)} €`} />
            <ResultLine
              label={labels.totalPlusValue}
              value={`${results.totalPlusValue >= 0 ? '+' : ''}${fmt(results.totalPlusValue)} €`}
              emphasis
              positive={results.totalPlusValue > 0}
              negative={results.totalPlusValue < 0}
            />
            <div className="bg-green/20 h-px" />
            {results.exonere ? (
              <div className="bg-green/20 rounded-md p-3 text-[14px] text-green">
                ✓ {labels.exonere}
              </div>
            ) : (
              <>
                <ResultLine
                  label={labels.impotTotal}
                  value={`${fmt(results.impotTotal)} €`}
                  emphasis
                  negative
                />
                <ResultLine label={labels.partIR} value={`${fmt(results.partIR)} €`} compact />
                <ResultLine label={labels.partPS} value={`${fmt(results.partPS)} €`} compact />
                <div className="bg-green/20 h-px" />
                <ResultLine
                  label={labels.netApresImpot}
                  value={`${fmt(results.netApresImpot)} €`}
                  emphasis
                />
              </>
            )}
          </div>
        </div>
      </div>

      <p className="rounded-md border border-amber-400/30 bg-amber-50/30 p-4 text-[13px] leading-[1.55] text-ink-2 dark:bg-amber-900/10">
        <strong className="text-ink">{isFr ? 'Note importante : ' : 'Important note: '}</strong>
        {labels.disclaimer}
      </p>
    </div>
  )
}

function ResultLine({
  label,
  value,
  emphasis = false,
  positive = false,
  negative = false,
  compact = false,
}: {
  label: string
  value: string
  emphasis?: boolean
  positive?: boolean
  negative?: boolean
  compact?: boolean
}) {
  const valueClass = positive ? 'text-green' : negative ? 'text-[#C8322B]' : 'text-ink'
  return (
    <div className="flex items-baseline justify-between gap-3">
      <p
        className={`m-0 ${compact ? 'text-[12px] text-ink-3' : 'text-[13px] text-ink-2'} leading-[1.4]`}
      >
        {label}
      </p>
      <p
        className={`m-0 shrink-0 font-mono ${
          emphasis ? 'text-[17px] font-bold' : compact ? 'text-[13px]' : 'text-[15px] font-semibold'
        } ${valueClass}`}
      >
        {value}
      </p>
    </div>
  )
}
