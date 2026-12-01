"use client";

import { categoryById } from "@/lib/categories";
import { csvMoney, downloadCsv } from "@/lib/csv";
import { categoryTotals } from "@/lib/data";
import { revenueSources } from "@/lib/revenue";
import { btnGhost, Section } from "./ui";

type Dataset = {
  id: string;
  title: string;
  description: string;
  download: () => void;
};

const DATASETS: readonly Dataset[] = [
  {
    id: "categorias",
    title: "Despesas por categoria",
    description: "Total aplicado em cada grupo de despesa do balancete 2025.",
    download: () =>
      downloadCsv(
        "despesas-por-categoria.csv",
        ["Categoria", "Valor (R$)", "Participação (%)"],
        categoryTotals.map((c) => [
          categoryById(c.id).label,
          csvMoney(c.amount),
          (c.share * 100).toFixed(1).replace(".", ","),
        ]),
      ),
  },
  {
    id: "receitas",
    title: "Receitas por origem",
    description: "Quanto veio de cada fonte em 2025.",
    download: () =>
      downloadCsv(
        "receitas-por-origem.csv",
        ["Origem", "Valor (R$)", "Participação (%)"],
        revenueSources.map((r) => [
          r.label,
          csvMoney(r.amount),
          (r.share * 100).toFixed(1).replace(".", ","),
        ]),
      ),
  },
];

export function OpenData() {
  return (
    <Section
      id="dados-abertos"
      title="Dados abertos"
      intro="Planilhas CSV, que abrem no Excel e no Google Planilhas."
    >
      <ul className="mx-auto max-w-3xl border-b border-border">
        {DATASETS.map((set) => (
          <li
            key={set.id}
            className="flex flex-wrap items-center gap-4 border-t border-border py-5"
          >
            <div className="min-w-0 flex-1 basis-48">
              <p className="text-lg font-semibold">{set.title}</p>
              <p className="text-sm text-muted-foreground">{set.description}</p>
            </div>
            <button type="button" onClick={set.download} className={btnGhost}>
              Baixar CSV
              <span className="sr-only">: {set.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </Section>
  );
}
