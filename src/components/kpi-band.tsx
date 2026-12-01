import Link from "next/link";
import { categoryById } from "@/lib/categories";
import { balance, categoryTotals, org, totals } from "@/lib/data";
import { formatBRLWhole, formatDate, formatPercent } from "@/lib/format";
import { btnPrimary } from "./ui";

type FigureProps = { label: string; value: number; hint: string };

function Figure({ label, value, hint }: FigureProps) {
  return (
    <div>
      <dt className="font-semibold text-muted-foreground">{label}</dt>
      <dd className="tabular mt-1 font-display text-2xl font-semibold leading-none text-primary-strong md:text-3xl">
        {formatBRLWhole(value)}
      </dd>
      <dd className="mt-2 text-sm text-muted-foreground">{hint}</dd>
    </div>
  );
}

/** Quanto de cada R$ 100 aplicados foi para cada tipo de gasto. */
function HundredBar() {
  const rows = categoryTotals.map((row) => ({
    ...row,
    meta: categoryById(row.id),
    cents: Math.round(row.share * 100),
  }));

  return (
    <div className="mt-8 border-t border-border pt-6">
      <h3 className="text-xl">A cada R$ 100 aplicados</h3>
      <div
        aria-hidden="true"
        className="mt-4 flex h-6 gap-1 overflow-hidden rounded-full"
      >
        {rows.map((r) => (
          <div
            key={r.id}
            className="ring-1 ring-inset ring-foreground/15"
            style={{ width: `${r.cents}%`, backgroundColor: r.meta.color }}
          />
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <li key={r.id} className="flex items-baseline gap-3">
            <span
              aria-hidden="true"
              className="size-3 shrink-0 rounded-full ring-1 ring-inset ring-foreground/15"
              style={{ backgroundColor: r.meta.color }}
            />
            <span className="flex-1">{r.meta.label}</span>
            <span className="tabular font-semibold">R$ {r.cents}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Resumo do ano em um único cartão, com atalho para o detalhe. */
export function KpiBand() {
  return (
    <section
      id="resumo"
      aria-labelledby="resumo-titulo"
      className="scroll-mt-6 mt-10 rounded-lg border border-border bg-card p-6 md:p-10"
    >
      <h2 id="resumo-titulo" className="text-3xl text-primary-strong">
        As contas de 2025
      </h2>
      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
        <Figure
          label="Recebido"
          value={totals.recebido}
          hint="Doações, bazar e outras entradas"
        />
        <Figure
          label="Aplicado"
          value={totals.aplicado}
          hint="Despesas do exercício"
        />
        <Figure
          label="Resultado do ano"
          value={totals.resultado}
          hint={`${formatPercent(totals.ratioAplicado)} do recebido foi aplicado`}
        />
        <Figure
          label="Disponível"
          value={balance.disponivel}
          hint={`Caixa, bancos e aplicações em ${formatDate(org.periodEnd)}`}
        />
      </dl>
      <HundredBar />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-md text-sm text-muted-foreground">
          Valores do balancete analítico de {org.periodLabel}, fornecido pela
          contabilidade da {org.name}.
        </p>
        <Link href="/transparencia" className={btnPrimary}>
          Ver prestação de contas e documentos
        </Link>
      </div>
    </section>
  );
}
