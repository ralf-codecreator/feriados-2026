export const siteConfig = {
  name: "Energia Certa",
  shortName: "Energia Certa",
  description:
    "Calcule o consumo de energia elétrica dos seus aparelhos, descubra o custo mensal e anual em reais e simule quanto você pode economizar na conta de luz.",
  url: "https://energiacerta.vercel.app",
  locale: "pt-BR",
  // ID do Google AdSense (Publisher ID)
  adsenseClient: "ca-pub-2787302030798239",
  twitter: "@energiacerta",
  defaultKwhPrice: 0.92,
  contactEmail: "contato@energiacerta.com.br",
} as const

export type SiteConfig = typeof siteConfig
