const cell = (value: string | number) =>
  `"${String(value).replaceAll('"', '""')}"`;

/**
 * Baixa uma planilha CSV. BOM + ponto e vírgula: o Excel em pt-BR abre com
 * acentos e colunas corretos.
 */
export function downloadCsv(
  filename: string,
  header: readonly string[],
  rows: readonly (readonly (string | number)[])[],
) {
  const body = [header, ...rows]
    .map((row) => row.map(cell).join(";"))
    .join("\r\n");
  const blob = new Blob(["﻿", body], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/** Valor em formato brasileiro para planilhas (vírgula decimal, sem milhar). */
export const csvMoney = (value: number) => value.toFixed(2).replace(".", ",");
