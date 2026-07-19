import Link from "next/link"
import {
  Refrigerator,
  Snowflake,
  ShowerHead,
  Microwave,
  WashingMachine,
  Wind,
  Tv,
  Monitor,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import type { Appliance } from "@/lib/appliances"
import { calcularConsumo, formatNumber } from "@/lib/calc"
import { siteConfig } from "@/lib/site"

const iconMap: Record<string, LucideIcon> = {
  "consumo-geladeira": Refrigerator,
  "consumo-ar-condicionado": Snowflake,
  "consumo-chuveiro": ShowerHead,
  "consumo-microondas": Microwave,
  "consumo-maquina-lavar": WashingMachine,
  "consumo-forno-eletrico": Wind,
  "consumo-tv": Tv,
  "consumo-computador": Monitor,
}

export function ApplianceCard({ appliance }: { appliance: Appliance }) {
  const Icon = iconMap[appliance.slug] ?? Refrigerator
  const { kwhMes } = calcularConsumo({
    watts: appliance.watts,
    hoursPerDay: appliance.hoursPerDay,
    daysPerMonth: appliance.daysPerMonth,
    kwhPrice: siteConfig.defaultKwhPrice,
  })

  return (
    <Link
      href={`/consumo/${appliance.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-primary">
          <Icon className="h-6 w-6" aria-hidden />
        </span>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
          {appliance.categoria}
        </span>
      </div>
      <h3 className="mt-4 font-display text-base font-bold text-foreground">
        {appliance.nome}
      </h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">
        {appliance.resumo}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <span className="text-sm text-muted-foreground">
          ~<strong className="text-foreground">{formatNumber(kwhMes, 0)} kWh</strong>/mês
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
          Ver consumo
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  )
}
