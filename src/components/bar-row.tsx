import { formatBRL, formatPercent } from "@/lib/format";

type BarRowProps = {
  label: string;
  hint?: string;
  color: string;
  amount: number;
  share: number;
};

/**
 * Linha de barra horizontal (melhor que pizza com muitas fatias). O significado
 * vem do rótulo + valor; a cor da barra é só reforço.
 */
export function BarRow({ label, hint, color, amount, share }: BarRowProps) {
  return (
    <li className="border-b border-border py-5 first:pt-0 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-lg font-semibold leading-tight">{label}</p>
        <p className="tabular">
          <span className="font-display text-xl">{formatBRL(amount)}</span>{" "}
          <span className="text-muted-foreground">{formatPercent(share)}</span>
        </p>
      </div>
      {hint ? <p className="text-muted-foreground">{hint}</p> : null}
      <div
        aria-hidden="true"
        className="mt-3 h-2.5 overflow-hidden rounded-full bg-track"
      >
        <div
          className="h-full rounded-full"
          style={{ width: `${share * 100}%`, backgroundColor: color }}
        />
      </div>
    </li>
  );
}
