import {
  Briefcase,
  Building2,
  Hammer,
  type LucideIcon,
  TrendingDown,
  Users,
} from "lucide-react";

/**
 * Grupos de despesa como aparecem no balancete analítico de 2025. Os nomes
 * seguem o plano de contas da contabilidade, sem reclassificar nada.
 */
export type CategoryId =
  | "servicos"
  | "gerais"
  | "pessoal"
  | "administrativa"
  | "depreciacao"
  | "outras";

export type CategoryMeta = {
  id: CategoryId;
  label: string;
  /** Contas do balancete que compõem o grupo. */
  hint: string;
  icon: LucideIcon;
  /** Cor da barra. Nunca é o único indicador: sempre há ícone, rótulo e valor. */
  color: string;
};

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    id: "servicos",
    label: "Serviços prestados por terceiros",
    hint: "Conta 5.3.10, serviços de pessoa física",
    icon: Briefcase,
    color: "var(--series-1)",
  },
  {
    id: "gerais",
    label: "Despesas gerais",
    hint: "Despesas diversas, material de escritório, honorários, telefones, alimentação e lanches",
    icon: Building2,
    color: "var(--series-2)",
  },
  {
    id: "pessoal",
    label: "Pessoal e encargos sociais",
    hint: "Salários, estagiários, vale-transporte, INSS e FGTS",
    icon: Users,
    color: "var(--series-3)",
  },
  {
    id: "administrativa",
    label: "Despesa administrativa",
    hint: "Conta 5.3.41 do balancete",
    icon: Hammer,
    color: "var(--series-4)",
  },
  {
    id: "depreciacao",
    label: "Depreciação",
    hint: "Desgaste contábil de máquinas e equipamentos, sem saída de dinheiro",
    icon: TrendingDown,
    color: "var(--series-5)",
  },
  {
    id: "outras",
    label: "Outras despesas",
    hint: "Despesas financeiras, cópias e consertos",
    icon: Briefcase,
    color: "var(--series-6)",
  },
] as const;

export const categoryById = (id: CategoryId): CategoryMeta => {
  const found = CATEGORIES.find((c) => c.id === id);
  if (!found) throw new Error(`Categoria desconhecida: ${id}`);
  return found;
};
