import { CATEGORIES, type CategoryId } from "./categories";

/**
 * Dados reais da APAC, lidos do Balancete Analítico de 01/01/2025 a
 * 31/12/2025 (public/documentos/balancete-2025.pdf) e dos documentos
 * institucionais publicados na seção Documentos.
 *
 * Privacidade (LGPD): o portal só trabalha com dados agregados. Nunca
 * armazene aqui nome, diagnóstico ou foto de pacientes.
 */
export const org = {
  name: "APAC",
  fullName: "Associação de Prevenção e Atenção ao Câncer",
  city: "Linhares - ES",
  cnpj: "09.263.239/0001-29",
  address:
    "Avenida Governador Lindenberg, nº 610, Centro, Linhares-ES, CEP 29.900-020",
  email: "apaclinhares@gmail.com",
  phones: ["(27) 3150-0891", "(27) 99526-5798"],
  /** WhatsApp divulgado no portfólio 2025 e no Instagram. */
  whatsapp: {
    label: "(27) 99858-1777",
    href: "https://wa.me/5527998581777",
  },
  instagram: {
    label: "@amigosdaapaclinhareses",
    href: "https://www.instagram.com/amigosdaapaclinhareses/",
  },
  /** Chave Pix oficial: o próprio CNPJ. */
  pixKey: "09.263.239/0001-29",
  founded: "2006-12-11",
  cnpjOpened: "2007-05-03",
  statuteRegistered: "2024-05-15",
  periodLabel: "janeiro a dezembro de 2025",
  periodEnd: "2025-12-31",
  lastUpdated: "2026-11-25",
} as const;

/** Receitas e despesas do exercício 2025, em reais. */
export const totals = (() => {
  const recebido = 110959.18;
  const aplicado = 102212.15;
  return {
    recebido,
    aplicado,
    resultado: Math.round((recebido - aplicado) * 100) / 100,
    ratioAplicado: aplicado / recebido,
  };
})();

/** Posição em 31/12/2025. */
export const balance = {
  ativoTotal: 53581.0,
  /** Caixa, contas bancárias e aplicações de curto prazo. */
  disponivel: 40195.8,
  superavitAcumulado: 53581.0,
} as const;

export type CategoryTotal = {
  id: CategoryId;
  amount: number;
  share: number;
};

/** Despesas agrupadas como no balancete (grupos 5.3, 5.5 e 5.7). */
const AMOUNTS: Record<CategoryId, number> = {
  servicos: 51747.43,
  gerais: 37638.4,
  pessoal: 7723.57,
  administrativa: 2586.67,
  depreciacao: 2057.04,
  outras: 459.04,
};

export const categoryTotals: readonly CategoryTotal[] = CATEGORIES.map((c) => ({
  id: c.id,
  amount: AMOUNTS[c.id],
  share: AMOUNTS[c.id] / totals.aplicado,
})).sort((a, b) => b.amount - a.amount);

export type DocumentItem = {
  id: string;
  title: string;
  period: string;
  meta: string;
  href: string;
};

export const documents: readonly DocumentItem[] = [
  {
    id: "balancete-2025",
    title: "Balancete analítico 2025",
    period: "01/01/2025 a 31/12/2025",
    meta: "PDF · 293 KB",
    href: "/documentos/balancete-2025.pdf",
  },
  {
    id: "estatuto",
    title: "Estatuto social",
    period: "Registrado em 15/05/2024",
    meta: "PDF · 10,5 MB",
    href: "/documentos/estatuto-apac.pdf",
  },
  {
    id: "portfolio-2025",
    title: "Portfólio institucional 2025",
    period: "História, atuação e formas de atendimento",
    meta: "PDF · 2,8 MB",
    href: "/documentos/portfolio-2025.pdf",
  },
  {
    id: "relatorio-atividades",
    title: "Relatório institucional de serviços e ações desenvolvidas",
    period: "Atividades gratuitas da APAC",
    meta: "Word (DOCX) · 125 KB",
    href: "/documentos/relatorio-atividades.docx",
  },
  {
    id: "cnpj",
    title: "Comprovante de inscrição e de situação cadastral (CNPJ)",
    period: "Emitido em 08/09/2026 · situação ativa",
    meta: "PDF · 88 KB",
    href: "/documentos/comprovante-cnpj.pdf",
  },
  {
    id: "bombeiros",
    title: "Declaração de dispensa do alvará do Corpo de Bombeiros",
    period: "Emitida em 02/12/2024 · válida até 02/12/2029",
    meta: "PDF · 603 KB",
    href: "/documentos/dispensa-alvara-bombeiros.pdf",
  },
  {
    id: "sanitario",
    title: "Declaração de dispensa do alvará sanitário",
    period: "Vigilância Sanitária de Linhares · 16/12/2024",
    meta: "PDF · 155 KB",
    href: "/documentos/dispensa-alvara-sanitario.pdf",
  },
];
