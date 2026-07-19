import type { Metadata } from "next"
import { PageHero, Prose } from "@/components/page-hero"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Saiba como o ${siteConfig.name} coleta, usa e protege seus dados, incluindo o uso de cookies e do Google AdSense.`,
  alternates: { canonical: "/politica-de-privacidade" },
  robots: { index: true, follow: true },
}

export default function PrivacidadePage() {
  return (
    <>
      <PageHero
        breadcrumb="Política de Privacidade"
        title="Política de Privacidade"
        description="Como tratamos seus dados e utilizamos cookies neste site."
      />
      <Prose>
        <p>
          A sua privacidade é importante para nós. Esta política explica como o{" "}
          {siteConfig.name} lida com informações ao utilizar nosso site.
        </p>

        <h2>1. Dados que coletamos</h2>
        <p>
          Nossa calculadora funciona inteiramente no seu navegador e não exige
          cadastro. Os valores que você digita não são armazenados em nossos
          servidores. Podemos coletar dados de navegação anônimos (como páginas
          visitadas) por meio de ferramentas de análise para melhorar o site.
        </p>

        <h2>2. Cookies</h2>
        <p>
          Utilizamos cookies para melhorar a experiência de navegação e para exibir
          anúncios relevantes. Você pode desativar os cookies nas configurações do
          seu navegador a qualquer momento.
        </p>

        <h2>3. Google AdSense e publicidade</h2>
        <ul>
          <li>
            Utilizamos o Google AdSense para exibir anúncios. Fornecedores terceiros,
            incluindo o Google, usam cookies para veicular anúncios com base em
            visitas anteriores a este e a outros sites.
          </li>
          <li>
            O uso de cookies de publicidade permite ao Google e a seus parceiros
            exibir anúncios com base nas suas visitas.
          </li>
          <li>
            Você pode desativar a publicidade personalizada acessando as
            Configurações de anúncios do Google.
          </li>
        </ul>

        <h2>4. Análise de tráfego</h2>
        <p>
          Podemos usar serviços de análise para entender como os visitantes usam o
          site. Esses serviços coletam informações de forma agregada e anônima.
        </p>

        <h2>5. Seus direitos</h2>
        <p>
          De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito de
          acessar, corrigir ou solicitar a exclusão de eventuais dados pessoais.
          Entre em contato pelo e-mail {siteConfig.contactEmail}.
        </p>

        <h2>6. Alterações</h2>
        <p>
          Esta política pode ser atualizada periodicamente. Recomendamos revisá-la
          de tempos em tempos.
        </p>
      </Prose>
    </>
  )
}
