import Link from "next/link"
import { Home, ChevronRight } from "lucide-react"

export function PageHero({
  title,
  description,
  breadcrumb,
}: {
  title: string
  description?: string
  breadcrumb: string
}) {
  return (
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
            <li className="font-medium text-foreground">{breadcrumb}</li>
          </ol>
        </nav>
        <h1 className="text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-pretty text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </header>
  )
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 text-foreground [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ul]:text-muted-foreground [&_a]:text-primary [&_a]:underline">
      {children}
    </div>
  )
}
