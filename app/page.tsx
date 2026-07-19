import Link from "next/link"
import { Zap, Calculator, TrendingDown, ShieldCheck, ArrowRight } from "lucide-react"
import { EnergyCalculator } from "@/components/energy-calculator"
import { SavingsSimulator } from "@/components/savings-simulator"
import { ApplianceCard } from "@/components/appliance-card"
import { AdBanner } from "@/components/ad-banner"
import { CtaSolar } from "@/components/cta-solar"
import { SoftwareApplicationJsonLd } from "@/components/json-ld"
import { appliances } from "@/lib/appliances"

export default function HomePage() {
  return (
    <>
      <SoftwareApplicationJsonLd />

      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-accent/60 to-background">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-3 py-1 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" aria-hidden />
              Calculadora gratuita de energia elétrica
            </span>
            <h1 className="mt-5 text-balance font-display text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl">
              Descubra quanto seus aparelhos gastam na{" "}
              <span className="text-primary">conta de luz</span>
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Calcule o consumo em kWh, o custo diário, mensal e anual de qualquer
              equipamento e simule quanto você pode economizar trocando por
              modelos mais eficientes.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="#calculadora"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Calculator className="h-4 w-4" aria-hidden />
                Calcular consumo
              </Link>
              <Link
                href="#equipamentos"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Ver consumo por aparelho
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AdBanner slot="topo" className="pt-6" />

      {/* Calculadora */}
      <section id="calculadora" className="scroll-mt-20 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              Calculadora de consumo de energia
            </h2>
            <p className="mt-2 text-muted-foreground">
              Informe a potência do aparelho e o tempo de uso para ver o custo
              estimado na sua conta de luz.
            </p>
          </div>
          <EnergyCalculator />
        </div>
      </section>

      {/* Simulador */}
      <section id="simulador" className="scroll-mt-20 bg-secondary/40 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              Simulador de economia
            </h2>
            <p className="mt-2 text-muted-foreground">
              Compare o consumo antes e depois da troca por um equipamento
              eficiente e veja a economia percentual e anual.
            </p>
          </div>
          <SavingsSimulator />
        </div>
      </section>

      <AdBanner slot="meio" className="py-8" />

      {/* Equipamentos (SEO programático) */}
      <section id="equipamentos" className="scroll-mt-20 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              Consumo de energia por aparelho
            </h2>
            <p className="mt-2 text-muted-foreground">
              Veja páginas detalhadas com consumo diário, mensal e anual, dicas de
              economia e perguntas frequentes para cada equipamento.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {appliances.map((appliance) => (
              <ApplianceCard key={appliance.slug} appliance={appliance} />
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="border-y border-border bg-secondary/40 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Calculator,
                title: "Cálculo instantâneo",
                text: "Resultados em tempo real conforme você digita, sem cadastro e totalmente gratuito.",
              },
              {
                icon: TrendingDown,
                title: "Economia real",
                text: "Descubra onde está gastando mais e quanto pode economizar por ano.",
              },
              {
                icon: ShieldCheck,
                title: "Baseado em médias reais",
                text: "Valores calculados a partir de médias de potência e tarifas do mercado brasileiro.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-primary">
                  <item.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <CtaSolar />
      </section>

      <AdBanner slot="rodape" className="pb-10" />
    </>
  )
}
