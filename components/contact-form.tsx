"use client"

import { useState } from "react"
import { Send, MailCheck } from "lucide-react"

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Integre aqui com seu backend, e-mail ou serviço de formulários.
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-success/30 bg-success/10 p-8 text-center">
        <MailCheck className="h-10 w-10 text-success" aria-hidden />
        <h2 className="font-display text-lg font-bold text-foreground">
          Mensagem enviada!
        </h2>
        <p className="text-sm text-muted-foreground">
          Obrigado pelo contato. Responderemos assim que possível.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className="mb-1.5 block text-sm font-medium text-foreground">
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
          />
        </div>
      </div>
      <div>
        <label htmlFor="assunto" className="mb-1.5 block text-sm font-medium text-foreground">
          Assunto
        </label>
        <input
          id="assunto"
          name="assunto"
          required
          className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
        />
      </div>
      <div>
        <label htmlFor="mensagem" className="mb-1.5 block text-sm font-medium text-foreground">
          Mensagem
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          required
          rows={5}
          className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Send className="h-4 w-4" aria-hidden />
        Enviar mensagem
      </button>
    </form>
  )
}
