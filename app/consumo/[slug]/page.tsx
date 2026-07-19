import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Home, ChevronRight, Lightbulb, CircleDollarSign } from "lucide-react"
import {
  appliances,
  getApplianceBySlug,
  getAllApplianceSlugs,
} from "@/lib/appliances"
import { calcularConsumo, formatBRL, formatNumber } from "@/lib/calc"
import { siteConfig } from "@/lib/site"
import { EnergyCalculator } from "@/components/energy-calculator"
import { FaqAccordion } from "@/components/faq-accordion"
import { ApplianceCard } from "@/components/appliance-card"
import { AdBanner } from "@/components/ad-banner"
import { CtaSolar } from "@/components/cta-solar"
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/json-ld"

export const dynamicParams = false

export function generateStaticParams() {
  return getAllApplianceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const appliance = getApplianceBySlug(slug)
  if (!appliance) return {}

  const title = `${appliance.titulo}: quanto gasta por mês?`
  const description = `Descubra o consumo de energia do ${appliance.nome.toLowerCase()} em kWh, o custo diário, mensal e anual na conta de luz e dicas para economizar.`
  const url = `/consumo/${appliance.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: "pt_BR",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }
}

export default async function AppliancePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const appliance = getApplianceBySlug(slug)
  if (!appliance) notFound()

  const resultado = calcularConsumo({
    watts: appliance.watts,
    hoursPerDay: appliance.hoursPerDay,
    daysPerMonth: appliance.daysPerMonth,
    kwhPrice: siteConfig.defaultKwhPrice,
  })

  const relacionados = appliances.filter((a) => a.slug !== appliance.slug).slice(0, 4)

  const stats = [
    { label: "Consumo diário", kwh: resultado.kwhDia, cost: resultado.custoDia },
    { label: "Consumo mensal", kwh: resultado.kwhMes, cost: resultado.custoMes },
    { label: "Consumo anual", kwh: resultado.kwhAno, cost: resultado.custoAno },
  ]

  return (
    <>
      <FaqJsonLd faqs={appliance.faqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Início", url: "/" },
          { name: appliance.nome, url: `/consumo/${appliance.slug}` },
        ]}
      />

      <article>
        {/* Cabeçalho */}
        <header className="border-b border-border bg-gradient-to-b from-accent/60 to-background">
          <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
            <nav aria-label="Trilha de navegação" className="mb-5">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="inline-flex items-center gap-1 hover:text-primary">
                    <Home className="h-3.5 w-3.5" aria-hidden />
                    Início
                  </Link>
                </li>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                <li className="font-medium text-foreground">{appliance.nome}</li>
              </ol>
            </nav>
            <span className="rounded-full bg-card px-3 py-1 text-sm font-medium text-primary">
              {appliance.categoria}
            </span>
            <h1 className="mt-4 text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl">
              {appliance.titulo}
            </h1>
            <p className="mt-3 text-pretty text-lg leading-relaxed text-muted-foreground">
              {appliance.resumo}
            </p>
          </div>
        </header>

        <AdBanner slot="topo" className="pt-6" />

        <div className="mx-auto max-w-4xl px-4 py-10">
          {/* Estatísticas */}
          <section aria-label="Resumo de consumo">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`rounded-xl border p-5 ${
                    i === 1
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card"
                  }`}
                >
                  <p
                    className={`text-sm font-medium ${
                      i === 1 ? "text-primary-foreground/85" : "text-muted-foreground"
                    }`}
                  >
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-extrabold">
                    {formatBRL(stat.cost)}
                  </p>
                  <p
                    className={`mt-0.5 text-sm ${
                      i === 1 ? "text-primary-foreground/85" : "text-muted-foreground"
                    }`}
                  >
                    {formatNumber(stat.kwh)} kWh
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Estimativa considerando {appliance.watts}W, {formatNumber(appliance.hoursPerDay)}h
              por dia, {appliance.daysPerMonth} dias/mês e tarifa de{" "}
              {formatBRL(siteConfig.defaultKwhPrice)}/kWh.
            </p>
          </section>

          {/* Descrição */}
          <section className="mt-10">
            <h2 className="font-display text-xl font-bold text-foreground">
              Entenda o consumo do {appliance.nome.toLowerCase()}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{appliance.descricao}</p>
          </section>

          {/* Calculadora personalizada */}
          <section className="mt-10">
            <h2 className="mb-4 font-display text-xl font-bold text-foreground">
              Calcule com os seus valores
            </h2>
            <EnergyCalculator
              applianceName={appliance.nome}
              initialWatts={appliance.watts}
              initialHours={appliance.hoursPerDay}
              initialDays={appliance.daysPerMonth}
            />
          </section>

          <AdBanner slot="meio" className="py-10" />

          {/* Dicas de economia */}
          <section className="mt-2">
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" aria-hidden />
              <h2 className="font-display text-xl font-bold text-foreground">
                Dicas para economizar
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {appliance.dicas.map((dica) => (
                <li
                  key={dica}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground"
                >
                  <CircleDollarSign className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                  {dica}
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="mt-10">
            <h2 className="mb-4 font-display text-xl font-bold text-foreground">
              Perguntas frequentes
            </h2>
            <FaqAccordion faqs={appliance.faqs} />
          </section>
        </div>

        <section className="pb-10">
          <CtaSolar />
        </section>

        {/* Relacionados */}
        <section className="border-t border-border bg-secondary/40 py-10">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 font-display text-xl font-bold text-foreground">
              Veja o consumo de outros aparelhos
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relacionados.map((a) => (
                <ApplianceCard key={a.slug} appliance={a} />
              ))}
            </div>
          </div>
        </section>

        <AdBanner slot="rodape" className="py-10" />
      </article>
    </>
  )
}
