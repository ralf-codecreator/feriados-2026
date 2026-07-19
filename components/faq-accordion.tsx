"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import type { Faq } from "@/lib/appliances"

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index
        return (
          <div key={faq.pergunta}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-foreground">{faq.pergunta}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-primary transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
              </button>
            </h3>
            {isOpen && (
              <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                {faq.resposta}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
