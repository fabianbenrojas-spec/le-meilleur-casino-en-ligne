'use client'

import { useMemo, useState } from 'react'

interface WagerCalculatorProps {
  locale: 'fr' | 'en'
}

const PRESETS_FR = [
  { label: 'Crésus — 200 €, wager 35×', deposit: 200, bonus: 200, wager: 35, rtp: 96 },
  { label: 'Lucky8 — 100 €, wager 35×', deposit: 100, bonus: 100, wager: 35, rtp: 96.1 },
  { label: 'Casinozer — 1 000 €, wager 35×', deposit: 200, bonus: 1000, wager: 35, rtp: 96 },
  { label: 'Madnix — 300 €, wager 40×', deposit: 300, bonus: 300, wager: 40, rtp: 95.8 },
  { label: 'BitcoinPenguin — 150 €, wager 50×', deposit: 150, bonus: 150, wager: 50, rtp: 96.8 },
]

const PRESETS_EN = [
  { label: 'Crésus — €200, 35× wager', deposit: 200, bonus: 200, wager: 35, rtp: 96 },
  { label: 'Lucky8 — €100, 35× wager', deposit: 100, bonus: 100, wager: 35, rtp: 96.1 },
  { label: 'Casinozer — €1,000, 35× wager', deposit: 200, bonus: 1000, wager: 35, rtp: 96 },
  { label: 'Madnix — €300, 40× wager', deposit: 300, bonus: 300, wager: 40, rtp: 95.8 },
  { label: 'BitcoinPenguin — €150, 50× wager', deposit: 150, bonus: 150, wager: 50, rtp: 96.8 },
]

function fmt(n: number, digits = 0): string {
  return n.toLocaleString('fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

export function WagerCalculator({ locale }: WagerCalculatorProps) {
  const isFr = locale === 'fr'
  const presets = isFr ? PRESETS_FR : PRESETS_EN

  const [deposit, setDeposit] = useState<number>(200)
  const [bonus, setBonus] = useState<number>(200)
  const [wager, setWager] = useState<number>(35)
  const [rtp, setRtp] = useState<number>(96)
  const [betPerSpin, setBetPerSpin] = useState<number>(1)
  const [wagerBase, setWagerBase] = useState<'bonus' | 'deposit_bonus'>('bonus')
  const [spinsPerMinute, setSpinsPerMinute] = useState<number>(10)

  const results = useMemo(() => {
    const safeDeposit = Math.max(0, deposit)
    const safeBonus = Math.max(0, bonus)
    const safeWager = Math.max(0, wager)
    const safeRtp = Math.max(0, Math.min(100, rtp))
    const safeBet = Math.max(0.01, betPerSpin)
    const safeSpm = Math.max(0.1, spinsPerMinute)

    const base = wagerBase === 'bonus' ? safeBonus : safeDeposit + safeBonus
    const totalWagering = base * safeWager
    const houseEdge = (100 - safeRtp) / 100
    const expectedLoss = totalWagering * houseEdge
    const spinsRequired = safeBet > 0 ? totalWagering / safeBet : 0
    const minutesRequired = safeSpm > 0 ? spinsRequired / safeSpm : 0
    const hoursRequired = minutesRequired / 60
    const startingBalance = safeDeposit + safeBonus
    const expectedFinalBalance = startingBalance - expectedLoss
    const netResult = expectedFinalBalance - safeDeposit

    return {
      totalWagering,
      expectedLoss,
      spinsRequired,
      minutesRequired,
      hoursRequired,
      startingBalance,
      expectedFinalBalance,
      netResult,
      houseEdgePct: houseEdge * 100,
    }
  }, [deposit, bonus, wager, rtp, betPerSpin, wagerBase, spinsPerMinute])

  const applyPreset = (p: (typeof presets)[number]) => {
    setDeposit(p.deposit)
    setBonus(p.bonus)
    setWager(p.wager)
    setRtp(p.rtp)
  }

  const labels = isFr
    ? {
        presets: 'Exemples pré-configurés',
        inputs: 'Paramètres du bonus',
        deposit: 'Votre dépôt (€)',
        bonus: 'Bonus reçu (€)',
        wager: 'Wager (multiplicateur)',
        wagerBase: 'Base du wager',
        wagerBaseBonus: 'Sur le bonus uniquement',
        wagerBaseBoth: 'Sur dépôt + bonus',
        rtp: 'RTP moyen des slots (%)',
        betPerSpin: 'Mise par tour (€)',
        spinsPerMinute: 'Tours par minute (rythme)',
        results: 'Résultats calculés',
        totalWagering: 'Mises totales à rouler',
        expectedLoss: 'Perte espérée sur la durée du wager',
        spinsRequired: 'Nombre de tours estimés',
        timeRequired: 'Durée de jeu estimée',
        startingBalance: 'Solde de départ (dépôt + bonus)',
        expectedBalance: 'Solde attendu en fin de wager',
        netResult: 'Résultat net espéré vs dépôt initial',
        netPositive: 'espérance positive en moyenne',
        netNegative: 'espérance négative en moyenne',
        disclaimer:
          "Les calculs ci-dessus sont des espérances mathématiques sur un très grand nombre de tours. La variance individuelle d'une session peut produire un résultat très différent — vous pouvez gagner ou perdre significativement plus que la valeur espérée. Le calculateur ne prend pas en compte les restrictions de mise maximale pendant le wager, les jeux exclus, ni les délais de validité.",
      }
    : {
        presets: 'Preset examples',
        inputs: 'Bonus parameters',
        deposit: 'Your deposit (€)',
        bonus: 'Bonus received (€)',
        wager: 'Wager (multiplier)',
        wagerBase: 'Wager base',
        wagerBaseBonus: 'On bonus only',
        wagerBaseBoth: 'On deposit + bonus',
        rtp: 'Average slot RTP (%)',
        betPerSpin: 'Bet per spin (€)',
        spinsPerMinute: 'Spins per minute (pace)',
        results: 'Computed results',
        totalWagering: 'Total wagering required',
        expectedLoss: 'Expected loss over the wager period',
        spinsRequired: 'Estimated number of spins',
        timeRequired: 'Estimated play duration',
        startingBalance: 'Starting balance (deposit + bonus)',
        expectedBalance: 'Expected balance at end of wager',
        netResult: 'Expected net result vs initial deposit',
        netPositive: 'positive expectation on average',
        netNegative: 'negative expectation on average',
        disclaimer:
          'Calculations above are mathematical expectations over a very large number of spins. Individual session variance can produce very different results — you may win or lose significantly more than the expected value. The calculator does not account for maximum bet restrictions during wagering, excluded games, nor validity periods.',
      }

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-3">
          {labels.presets}
        </p>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => applyPreset(p)}
              className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-ink hover:border-green hover:text-green"
              data-event="calculator_preset"
              data-preset={p.label}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Inputs */}
        <div className="rounded-lg border border-line bg-surface p-6">
          <h3 className="mb-5 font-serif text-[18px] font-semibold text-ink">{labels.inputs}</h3>
          <div className="space-y-4">
            <InputRow
              label={labels.deposit}
              value={deposit}
              onChange={setDeposit}
              min={0}
              step={10}
            />
            <InputRow label={labels.bonus} value={bonus} onChange={setBonus} min={0} step={10} />
            <InputRow
              label={labels.wager}
              value={wager}
              onChange={setWager}
              min={0}
              max={100}
              step={1}
            />

            <div>
              <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-3">
                {labels.wagerBase}
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setWagerBase('bonus')}
                  className={`flex-1 rounded-md border px-3 py-2 text-[13px] transition-colors ${
                    wagerBase === 'bonus'
                      ? 'bg-green/10 border-green font-semibold text-green'
                      : 'border-line bg-surface text-ink hover:border-ink-3'
                  }`}
                >
                  {labels.wagerBaseBonus}
                </button>
                <button
                  onClick={() => setWagerBase('deposit_bonus')}
                  className={`flex-1 rounded-md border px-3 py-2 text-[13px] transition-colors ${
                    wagerBase === 'deposit_bonus'
                      ? 'bg-green/10 border-green font-semibold text-green'
                      : 'border-line bg-surface text-ink hover:border-ink-3'
                  }`}
                >
                  {labels.wagerBaseBoth}
                </button>
              </div>
            </div>

            <InputRow
              label={labels.rtp}
              value={rtp}
              onChange={setRtp}
              min={85}
              max={100}
              step={0.1}
            />
            <InputRow
              label={labels.betPerSpin}
              value={betPerSpin}
              onChange={setBetPerSpin}
              min={0.1}
              step={0.1}
            />
            <InputRow
              label={labels.spinsPerMinute}
              value={spinsPerMinute}
              onChange={setSpinsPerMinute}
              min={1}
              max={60}
              step={1}
            />
          </div>
        </div>

        {/* Results */}
        <div className="border-green/30 bg-green/5 rounded-lg border p-6">
          <h3 className="mb-5 font-serif text-[18px] font-semibold text-ink">{labels.results}</h3>
          <div className="space-y-4">
            <ResultRow
              label={labels.totalWagering}
              value={`${fmt(results.totalWagering)} €`}
              emphasis
            />
            <ResultRow
              label={labels.expectedLoss}
              value={`${fmt(results.expectedLoss)} €`}
              hint={`${fmt(results.houseEdgePct, 1)} % ${isFr ? 'house edge' : 'house edge'}`}
            />
            <ResultRow label={labels.spinsRequired} value={fmt(results.spinsRequired)} />
            <ResultRow
              label={labels.timeRequired}
              value={
                results.hoursRequired >= 1
                  ? `${fmt(results.hoursRequired, 1)} h`
                  : `${fmt(results.minutesRequired, 0)} min`
              }
              hint={`${fmt(spinsPerMinute)} ${isFr ? 'tours/minute' : 'spins/minute'}`}
            />
            <div className="bg-green/20 h-px" />
            <ResultRow label={labels.startingBalance} value={`${fmt(results.startingBalance)} €`} />
            <ResultRow
              label={labels.expectedBalance}
              value={`${fmt(results.expectedFinalBalance)} €`}
            />
            <ResultRow
              label={labels.netResult}
              value={`${results.netResult >= 0 ? '+' : ''}${fmt(results.netResult)} €`}
              emphasis
              positive={results.netResult > 0}
              negative={results.netResult < 0}
              hint={results.netResult >= 0 ? labels.netPositive : labels.netNegative}
            />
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

function InputRow({
  label,
  value,
  onChange,
  min,
  max,
  step,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  step?: number
}) {
  return (
    <div>
      <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-3">
        {label}
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="w-full rounded-md border border-line bg-bg-sunken px-3 py-2 font-mono text-[15px] text-ink focus:border-green focus:outline-none"
      />
    </div>
  )
}

function ResultRow({
  label,
  value,
  emphasis = false,
  positive = false,
  negative = false,
  hint,
}: {
  label: string
  value: string
  emphasis?: boolean
  positive?: boolean
  negative?: boolean
  hint?: string
}) {
  const valueClass = positive
    ? 'text-green'
    : negative
      ? 'text-[#C8322B]'
      : emphasis
        ? 'text-ink'
        : 'text-ink-2'
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="m-0 text-[13px] leading-[1.4] text-ink-2">{label}</p>
        <p
          className={`m-0 shrink-0 font-mono text-[${emphasis ? '18' : '15'}px] font-${emphasis ? 'bold' : 'semibold'} ${valueClass}`}
        >
          {value}
        </p>
      </div>
      {hint && <p className="m-0 mt-0.5 font-mono text-[11px] text-ink-3">{hint}</p>}
    </div>
  )
}
