import type { Metadata } from "next"
import { PageHero, Prose } from "@/components/page-hero"
import { AdBanner } from "@/components/ad-banner"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Sobre",
  description: `Conheça o ${siteConfig.name}, a calculadora gratuita que ajuda você a entender e reduzir o consumo de energia elétrica da sua casa ou empresa.`,
  alternates: { canonical: "/sobre" },
}

export default function SobrePage() {
  return (
    <>
      <PageHero
        breadcrumb="Sobre"
        title="Sobre o Energia Certa"
        description="Ajudamos brasileiros a entender e reduzir a conta de luz com informação clara e ferramentas gratuitas."
      />
      <Prose>
        <p>
          O {siteConfig.name} nasceu com um objetivo simples: tornar o consumo de
          energia elétrica fácil de entender. Muita gente recebe a conta de luz sem
          saber quais aparelhos realmente pesam no valor final. Nós transformamos
          watts, horas e tarifas em números claros: quanto cada equipamento custa
          por dia, por mês e por ano.
        </p>

        <h2>O que oferecemos</h2>
        <ul>
          <li>Calculadora instantânea de consumo e custo de energia.</li>
          <li>Simulador de economia ao trocar aparelhos por modelos eficientes.</li>
          <li>Páginas detalhadas de consumo para os principais eletrodomésticos.</li>
          <li>Dicas práticas e perguntas frequentes sobre economia de energia.</li>
        </ul>

        <h2>Como calculamos</h2>
        <p>
          Utilizamos a fórmula padrão de consumo elétrico: a potência do aparelho
          (em watts) multiplicada pelas horas de uso e pelos dias, dividida por
          1.000 para chegar ao consumo em kWh. O custo é obtido multiplicando o
          consumo pela tarifa de energia. As potências médias têm como base valores
          típicos do mercado brasileiro.
        </p>

        <h2>Aviso importante</h2>
        <p>
          Os resultados são estimativas para fins educativos. O consumo real varia
          conforme o modelo do aparelho, seus hábitos de uso e a tarifa cobrada pela
          sua distribuidora de energia. Consulte sempre a sua conta de luz para
          valores exatos.
        </p>
      </Prose>
      <AdBanner slot="rodape" className="pb-12" />
    </>
  )
}
