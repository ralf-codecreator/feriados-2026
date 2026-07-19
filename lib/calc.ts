/**
 * Funções utilitárias para cálculo de consumo e custo de energia elétrica.
 * Fórmula base: consumo (kWh) = (potência em W * horas por dia * dias) / 1000
 */

export interface ConsumoInput {
  /** Potência do aparelho em Watts */
  watts: number
  /** Horas de uso por dia */
  hoursPerDay: number
  /** Dias de uso por mês */
  daysPerMonth: number
  /** Preço do kWh em reais */
  kwhPrice: number
}

export interface ConsumoResultado {
  kwhDia: number
  kwhMes: number
  kwhAno: number
  custoDia: number
  custoMes: number
  custoAno: number
}

export function calcularConsumo({
  watts,
  hoursPerDay,
  daysPerMonth,
  kwhPrice,
}: ConsumoInput): ConsumoResultado {
  const kwhDia = (watts * hoursPerDay) / 1000
  const kwhMes = kwhDia * daysPerMonth
  const kwhAno = kwhDia * daysPerMonth * 12

  return {
    kwhDia,
    kwhMes,
    kwhAno,
    custoDia: kwhDia * kwhPrice,
    custoMes: kwhMes * kwhPrice,
    custoAno: kwhAno * kwhPrice,
  }
}

export interface EconomiaResultado {
  custoAtualMes: number
  custoNovoMes: number
  economiaMes: number
  economiaAno: number
  economiaPercentual: number
}

/**
 * Simula a economia ao trocar um aparelho por um mais eficiente.
 */
export function calcularEconomia({
  wattsAtual,
  wattsNovo,
  hoursPerDay,
  daysPerMonth,
  kwhPrice,
}: {
  wattsAtual: number
  wattsNovo: number
  hoursPerDay: number
  daysPerMonth: number
  kwhPrice: number
}): EconomiaResultado {
  const atual = calcularConsumo({ watts: wattsAtual, hoursPerDay, daysPerMonth, kwhPrice })
  const novo = calcularConsumo({ watts: wattsNovo, hoursPerDay, daysPerMonth, kwhPrice })

  const economiaMes = atual.custoMes - novo.custoMes
  const economiaAno = atual.custoAno - novo.custoAno
  const economiaPercentual = atual.custoMes > 0 ? (economiaMes / atual.custoMes) * 100 : 0

  return {
    custoAtualMes: atual.custoMes,
    custoNovoMes: novo.custoMes,
    economiaMes,
    economiaAno,
    economiaPercentual,
  }
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number.isFinite(value) ? value : 0)
}

export function formatNumber(value: number, digits = 2): string {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(Number.isFinite(value) ? value : 0)
}
