const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const brlWhole = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

const percent = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  maximumFractionDigits: 1,
});

// timeZone fixo evita diferença de dia entre servidor e navegador (hidratação).
const dateShort = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export const formatBRL = (value: number) => brl.format(value);
export const formatPercent = (ratio: number) => percent.format(ratio);
export const formatDate = (iso: string) => dateShort.format(new Date(iso));

/** Reais sem centavos, para números de destaque. */
export function formatBRLWhole(value: number): string {
  return brlWhole.format(value);
}
