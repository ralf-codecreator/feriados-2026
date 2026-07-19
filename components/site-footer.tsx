import Link from "next/link"
import { Zap } from "lucide-react"
import { appliances } from "@/lib/appliances"
import { siteConfig } from "@/lib/site"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-16 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Zap className="h-5 w-5" aria-hidden />
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                Energia<span className="text-primary">Certa</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Calcule o consumo de energia dos seus aparelhos e descubra como
              reduzir a conta de luz.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Ferramentas</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/#calculadora" className="text-muted-foreground hover:text-primary">
                  Calculadora de consumo
                </Link>
              </li>
              <li>
                <Link href="/#simulador" className="text-muted-foreground hover:text-primary">
                  Simulador de economia
                </Link>
              </li>
              <li>
                <Link href="/#equipamentos" className="text-muted-foreground hover:text-primary">
                  Consumo por aparelho
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Equipamentos</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {appliances.slice(0, 5).map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/consumo/${a.slug}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {a.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Institucional</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/sobre" className="text-muted-foreground hover:text-primary">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-muted-foreground hover:text-primary">
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="text-muted-foreground hover:text-primary"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/termos-de-uso" className="text-muted-foreground hover:text-primary">
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Os valores apresentados são estimativas baseadas em médias de mercado
            e servem apenas para fins informativos. O consumo real pode variar
            conforme o modelo do aparelho, hábitos de uso e a tarifa de energia da
            sua distribuidora.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
