import {
  Heart,
  type LucideIcon,
  Shapes,
  Store,
  TrendingUp,
} from "lucide-react";
import { totals } from "./data";

export type RevenueSource = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  color: string;
  amount: number;
  share: number;
};

/** Receitas do exercício 2025, como classificadas no balancete (grupo 6.1). */
const META = [
  {
    id: "outras-entradas",
    label: "Outras entradas",
    description:
      "Conta 6.1.90.38 do balancete, sem detalhamento da origem no documento",
    icon: Shapes,
    color: "var(--series-1)",
    amount: 79955.53,
  },
  {
    id: "doacoes",
    label: "Doações",
    description: "Conta 6.1.90.43 do balancete",
    icon: Heart,
    color: "var(--series-2)",
    amount: 24225.01,
  },
  {
    id: "bazar",
    label: "Bazar",
    description: "Vendas do bazar, que voltam para as atividades da APAC",
    icon: Store,
    color: "var(--series-3)",
    amount: 6584.96,
  },
  {
    id: "financeiras",
    label: "Receitas financeiras",
    description: "Rendimentos e juros creditados",
    icon: TrendingUp,
    color: "var(--series-4)",
    amount: 193.68,
  },
] as const;

export const revenueSources: readonly RevenueSource[] = META.map((m) => ({
  ...m,
  share: m.amount / totals.recebido,
})).sort((a, b) => b.amount - a.amount);
