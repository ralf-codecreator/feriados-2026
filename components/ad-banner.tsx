"use client"

import { useEffect } from "react"
import { siteConfig } from "@/lib/site"

type AdSlot = "topo" | "meio" | "rodape"

interface AdBannerProps {
  slot: AdSlot
  /** ID do bloco de anúncio criado no painel do AdSense */
  adSlotId?: string
  className?: string
}

const labels: Record<AdSlot, string> = {
  topo: "Publicidade",
  meio: "Publicidade",
  rodape: "Publicidade",
}

const formats: Record<AdSlot, { format: string; minHeight: string }> = {
  topo: { format: "horizontal", minHeight: "90px" },
  meio: { format: "rectangle", minHeight: "250px" },
  rodape: { format: "horizontal", minHeight: "90px" },
}

/**
 * Bloco de anúncio responsivo do Google AdSense.
 * Enquanto o AdSense não estiver configurado (ID placeholder), exibe um
 * espaço reservado visual para facilitar o posicionamento.
 */
export function AdBanner({ slot, adSlotId, className }: AdBannerProps) {
  const isConfigured =
    siteConfig.adsenseClient !== "ca-pub-0000000000000000" && !!adSlotId

  useEffect(() => {
    if (!isConfigured) return
    try {
      // @ts-expect-error adsbygoogle é injetado pelo script do AdSense
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      // Silencia erros de push quando o script ainda não carregou
    }
  }, [isConfigured])

  return (
    <aside
      aria-label="Anúncio"
      className={`w-full ${className ?? ""}`}
    >
      <div className="mx-auto max-w-5xl px-4">
        <div
          className="flex flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted/40"
          style={{ minHeight: formats[slot].minHeight }}
        >
          {isConfigured ? (
            <ins
              className="adsbygoogle block w-full"
              style={{ display: "block", minHeight: formats[slot].minHeight }}
              data-ad-client={siteConfig.adsenseClient}
              data-ad-slot={adSlotId}
              data-ad-format={formats[slot].format}
              data-full-width-responsive="true"
            />
          ) : (
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {labels[slot]}
            </span>
          )}
        </div>
      </div>
    </aside>
  )
}
