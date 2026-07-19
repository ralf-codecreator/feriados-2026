import type { Metadata } from "next"
import { Mail, MapPin } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { ContactForm } from "@/components/contact-form"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contato",
  description: `Fale com a equipe do ${siteConfig.name}. Tire dúvidas, envie sugestões ou proponha parcerias.`,
  alternates: { canonical: "/contato" },
}

export default function ContatoPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contato"
        title="Fale com a gente"
        description="Dúvidas, sugestões ou parcerias? Envie uma mensagem que responderemos assim que possível."
      />
      <div className="mx-auto grid max-w-4xl gap-8 px-4 py-10 md:grid-cols-[1fr_1.5fr]">
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">
              <Mail className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-foreground">E-mail</h2>
              <p className="mt-1 text-sm text-muted-foreground">{siteConfig.contactEmail}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">
              <MapPin className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Atendimento</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                100% online, para todo o Brasil.
              </p>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </>
  )
}
