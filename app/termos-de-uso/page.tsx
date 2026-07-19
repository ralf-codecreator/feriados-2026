import type { Metadata } from "next"
import { PageHero, Prose } from "@/components/page-hero"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: `Conheça os termos e condições de uso do ${siteConfig.name}.`,
  alternates: { canonical: "/termos-de-uso" },
}

export default function TermosPage() {
  return (
    <>
      <PageHero
        breadcrumb="Termos de Uso"
        title="Termos de Uso"
        description="Condições para utilização do site e das ferramentas do Energia Certa."
      />
      <Prose>
        <p>
          Ao acessar e utilizar o {siteConfig.name}, você concorda com os termos
          descritos abaixo. Leia com atenção.
        </p>

        <h2>1. Uso do site</h2>
        <p>
          As ferramentas e conteúdos são disponibilizados gratuitamente para fins
          informativos e educativos. Você se compromete a utilizá-los de forma
          lícita e adequada.
        </p>

        <h2>2. Natureza das estimativas</h2>
        <p>
          Os cálculos de consumo e custo de energia são estimativas baseadas em
          potências médias e na tarifa informada. Os valores reais podem variar
          conforme o modelo do aparelho, hábitos de uso e a tarifa da sua
          distribuidora. O {siteConfig.name} não se responsabiliza por decisões
          tomadas com base nas estimativas apresentadas.
        </p>

        <h2>3. Propriedade intelectual</h2>
        <p>
          Todo o conteúdo do site, incluindo textos, marca e layout, é protegido por
          direitos autorais. A reprodução sem autorização é proibida.
        </p>

        <h2>4. Links e anúncios de terceiros</h2>
        <p>
          O site pode conter anúncios e links para sites de terceiros, incluindo
          parceiros e comparadores de serviços. Não nos responsabilizamos pelo
          conteúdo, práticas ou políticas desses sites externos.
        </p>

        <h2>5. Limitação de responsabilidade</h2>
        <p>
          O site é fornecido "no estado em que se encontra". Não garantimos que
          estará livre de erros ou disponível de forma ininterrupta.
        </p>

        <h2>6. Alterações dos termos</h2>
        <p>
          Podemos atualizar estes termos a qualquer momento. O uso contínuo do site
          após alterações implica concordância com as novas condições.
        </p>
      </Prose>
    </>
  )
}
