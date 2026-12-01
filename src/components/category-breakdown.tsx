import { categoryById } from "@/lib/categories";
import { categoryTotals, org, totals } from "@/lib/data";
import { formatBRL } from "@/lib/format";
import { BarRow } from "./bar-row";
import { Section } from "./ui";

export function CategoryBreakdown() {
  return (
    <Section
      id="categorias"
      title="Despesas: para onde vai"
      intro={`${formatBRL(totals.aplicado)} aplicados de ${org.periodLabel}, por grupo de despesa do balancete.`}
    >
      <ol className="mx-auto max-w-3xl">
        {categoryTotals.map((row) => {
          const meta = categoryById(row.id);
          return (
            <BarRow
              key={row.id}
              label={meta.label}
              hint={meta.hint}
              color={meta.color}
              amount={row.amount}
              share={row.share}
            />
          );
        })}
      </ol>
    </Section>
  );
}
