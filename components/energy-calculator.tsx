"use client"

import { useMemo, useState } from "react"
import { Calculator, Zap, CircleDollarSign } from "lucide-react"
import { calcularConsumo, formatBRL, formatNumber } from "@/lib/calc"
import { siteConfig } from "@/lib/site"

interface EnergyCalculatorProps {
  initialWatts?: number
  initialHours?: number
  initialDays?: number
  applianceName?: string
}

function NumberField({
  id,
  label,
  suffix,
  value,
  onChange,
  step = "1",
  min = "0",
}: {
  id: string
  label: string
  suffix?: string
  value: number | ""
  onChange: (v: number | "") => void
  step?: string
  min?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          value={value}
          onChange={(e) =>
            onChange(e.target.value === "" ? "" : Number(e.target.value))
          }
          className="w-full rounded-lg border border-input bg-background px-3 py-2.5 pr-14 text-foreground shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
            {suffix}
          </span>
        )}
      </div>
    </div>
  )
}

function ResultRow({
  label,
  kwh,
  cost,
  highlight = false,
}: {
  label: string
  kwh: number
  cost: number
  highlight?: boolean
}) {
  return (
    <div
      className={`flex items-center justify-between rounded-lg px-4 py-3 ${
        highlight
          ? "bg-primary text-primary-foreground"
          : "bg-secondary text-foreground"
      }`}
    >
      <div>
        <p className={`text-sm font-medium ${highlight ? "text-primary-foreground" : "text-foreground"}`}>
          {label}
        </p>
        <p className={`text-xs ${highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
          {formatNumber(kwh)} kWh
        </p>
      </div>
      <p className="font-display text-lg font-bold">{formatBRL(cost)}</p>
    </div>
  )
}

export function EnergyCalculator({
  initialWatts = 100,
  initialHours = 5,
  initialDays = 30,
  applianceName,
}: EnergyCalculatorProps) {
  const [watts, setWatts] = useState<number | "">(initialWatts)
  const [hours, setHours] = useState<number | "">(initialHours)
  const [days, setDays] = useState<number | "">(initialDays)
  const [kwhPrice, setKwhPrice] = useState<number | "">(siteConfig.defaultKwhPrice)

  const resultado = useMemo(
    () =>
      calcularConsumo({
        watts: Number(watts) || 0,
        hoursPerDay: Number(hours) || 0,
        daysPerMonth: Number(days) || 0,
        kwhPrice: Number(kwhPrice) || 0,
      }),
    [watts, hours, days, kwhPrice],
  )

  return (
    <div className="grid gap-6 rounded-2xl border border-border bg-card p-5 shadow-sm md:grid-cols-2 md:p-6">
      <div>
        <div className="mb-4 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-primary">
            <Calculator className="h-5 w-5" aria-hidden />
          </span>
          <h2 className="font-display text-lg font-bold text-foreground">
            {applianceName
              ? `Calcular consumo — ${applianceName}`
              : "Calculadora de consumo"}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField
            id="watts"
            label="Potência do aparelho"
            suffix="W"
            value={watts}
            onChange={setWatts}
          />
          <NumberField
            id="hours"
            label="Horas de uso por dia"
            suffix="h"
            value={hours}
            onChange={setHours}
            step="0.5"
          />
          <NumberField
            id="days"
            label="Dias de uso por mês"
            suffix="dias"
            value={days}
            onChange={setDays}
          />
          <NumberField
            id="kwh"
            label="Valor do kWh"
            suffix="R$"
            value={kwhPrice}
            onChange={setKwhPrice}
            step="0.01"
          />
        </div>

        <p className="mt-4 flex items-start gap-2 rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
          <Zap className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
          Dica: o valor do kWh está na sua conta de luz. A média no Brasil fica
          em torno de R$ 0,92, incluindo impostos.
        </p>
      </div>

      <div className="flex flex-col justify-center">
        <div className="mb-3 flex items-center gap-2">
          <CircleDollarSign className="h-5 w-5 text-success" aria-hidden />
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Resultado estimado
          </h3>
        </div>
        <div className="space-y-2.5">
          <ResultRow label="Custo diário" kwh={resultado.kwhDia} cost={resultado.custoDia} />
          <ResultRow label="Custo mensal" kwh={resultado.kwhMes} cost={resultado.custoMes} highlight />
          <ResultRow label="Custo anual" kwh={resultado.kwhAno} cost={resultado.custoAno} />
        </div>
      </div>
    </div>
  )
}
