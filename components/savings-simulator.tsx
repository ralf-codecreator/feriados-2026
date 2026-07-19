"use client"

import { useMemo, useState } from "react"
import { TrendingDown, Lightbulb } from "lucide-react"
import { calcularEconomia, formatBRL } from "@/lib/calc"
import { siteConfig } from "@/lib/site"

interface SavingsSimulatorProps {
  initialWattsAtual?: number
  initialWattsNovo?: number
  initialHours?: number
  initialDays?: number
}

function Field({
  id,
  label,
  suffix,
  value,
  onChange,
  step = "1",
}: {
  id: string
  label: string
  suffix?: string
  value: number | ""
  onChange: (v: number | "") => void
  step?: string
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
          min="0"
          step={step}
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

export function SavingsSimulator({
  initialWattsAtual = 100,
  initialWattsNovo = 15,
  initialHours = 5,
  initialDays = 30,
}: SavingsSimulatorProps) {
  const [wattsAtual, setWattsAtual] = useState<number | "">(initialWattsAtual)
  const [wattsNovo, setWattsNovo] = useState<number | "">(initialWattsNovo)
  const [hours, setHours] = useState<number | "">(initialHours)
  const [days, setDays] = useState<number | "">(initialDays)
  const kwhPrice = siteConfig.defaultKwhPrice

  const r = useMemo(
    () =>
      calcularEconomia({
        wattsAtual: Number(wattsAtual) || 0,
        wattsNovo: Number(wattsNovo) || 0,
        hoursPerDay: Number(hours) || 0,
        daysPerMonth: Number(days) || 0,
        kwhPrice,
      }),
    [wattsAtual, wattsNovo, hours, days, kwhPrice],
  )

  return (
    <div className="grid gap-6 rounded-2xl border border-border bg-card p-5 shadow-sm md:grid-cols-2 md:p-6">
      <div>
        <div className="mb-4 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-primary">
            <TrendingDown className="h-5 w-5" aria-hidden />
          </span>
          <h2 className="font-display text-lg font-bold text-foreground">
            Simulador de economia
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="watts-atual"
            label="Potência atual"
            suffix="W"
            value={wattsAtual}
            onChange={setWattsAtual}
          />
          <Field
            id="watts-novo"
            label="Potência do novo aparelho"
            suffix="W"
            value={wattsNovo}
            onChange={setWattsNovo}
          />
          <Field
            id="sim-hours"
            label="Horas por dia"
            suffix="h"
            value={hours}
            onChange={setHours}
            step="0.5"
          />
          <Field
            id="sim-days"
            label="Dias por mês"
            suffix="dias"
            value={days}
            onChange={setDays}
          />
        </div>

        <p className="mt-4 flex items-start gap-2 rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
          Exemplo: uma lâmpada incandescente de 100W substituída por uma LED de
          15W mantém a mesma iluminação com muito menos consumo.
        </p>
      </div>

      <div className="flex flex-col justify-center gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-border bg-secondary p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Antes / mês
            </p>
            <p className="mt-1 font-display text-lg font-bold text-foreground">
              {formatBRL(r.custoAtualMes)}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-secondary p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Depois / mês
            </p>
            <p className="mt-1 font-display text-lg font-bold text-foreground">
              {formatBRL(r.custoNovoMes)}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-success p-5 text-success-foreground">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Economia anual</p>
            <span className="rounded-full bg-success-foreground/15 px-2.5 py-1 text-xs font-bold">
              {r.economiaPercentual.toFixed(0)}% menos
            </span>
          </div>
          <p className="mt-1 font-display text-3xl font-extrabold">
            {formatBRL(r.economiaAno)}
          </p>
          <p className="mt-1 text-sm text-success-foreground/85">
            Você economiza {formatBRL(r.economiaMes)} por mês trocando por um
            equipamento mais eficiente.
          </p>
        </div>
      </div>
    </div>
  )
}
