import { org, totals } from "@/lib/data";
import { formatBRL } from "@/lib/format";
import { revenueSources } from "@/lib/revenue";
import { BarRow } from "./bar-row";
import { Section } from "./ui";

export function RevenueBreakdown() {
  return (
    <Section
      id="receitas"
      title="Receitas: de onde vem"
      intro={`${formatBRL(totals.recebido)} recebidos de ${org.periodLabel}, por origem, como o balancete classifica.`}
    >
      <ol className="mx-auto max-w-3xl">
        {revenueSources.map((row) => (
          <BarRow
            key={row.id}
            label={row.label}
            hint={row.description}
            color={row.color}
            amount={row.amount}
            share={row.share}
          />
        ))}
      </ol>
    </Section>
  );
}
