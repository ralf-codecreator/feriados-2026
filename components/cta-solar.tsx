import { Sun, ArrowRight } from "lucide-react"

/**
 * Chamada para ação (CTA) para comparadores de energia solar.
 * Área preparada para links de afiliados / parceiros.
 */
export function CtaSolar() {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <div className="flex flex-col items-start gap-6 rounded-2xl border border-primary/20 bg-accent p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sun className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-accent-foreground">
              Cansado da conta de luz alta?
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-accent-foreground/80">
              Compare orçamentos de energia solar e descubra em quanto tempo o
              investimento se paga. Simulação gratuita e sem compromisso.
            </p>
          </div>
        </div>
        <a
          href="#"
          rel="sponsored nofollow"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Comparar energia solar
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </section>
  )
}
