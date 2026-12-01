/**
 * Presidência conforme a Apresentação institucional de julho de 2026. A ata de
 * 22/03/2024 trazia outra diretoria, com mandato de 2 anos (art. 19). Os
 * demais cargos e o conselho fiscal atuais ainda não foram informados.
 */
export const board = [
  { role: "Presidente", name: "Maria Eliana Dadalto Melo" },
  { role: "Vice-presidente", name: "José Zitenfeld Cardia" },
] as const;

export type Rule = {
  title: string;
  body: string;
  source: string;
};

/** Regras do estatuto que protegem o dinheiro. Cada item cita o artigo. */
export const rules: readonly Rule[] = [
  {
    title: "Nada de lucro ou bônus",
    body: "Dirigentes não são remunerados e a associação não distribui lucros, bonificações ou excedentes a ninguém.",
    source: "Estatuto, art. 2º (§ único), art. 16 (§ único) e art. 19 (§ 1º)",
  },
  {
    title: "Dinheiro em conta da APAC",
    body: "Todos os recursos recebidos são depositados em contas bancárias vinculadas à instituição e aplicados nos objetivos do estatuto.",
    source: "Estatuto, art. 35",
  },
  {
    title: "Pagamentos com duas assinaturas",
    body: "Cheques e ordens de pagamento são assinados pela presidente em conjunto com o tesoureiro.",
    source: "Estatuto, art. 21, VII",
  },
  {
    title: "Conselho fiscal confere as contas",
    body: "Três membros efetivos e três suplentes analisam a contabilidade a cada semestre e apresentam parecer em dezembro.",
    source: "Estatuto, art. 20 e art. 27",
  },
  {
    title: "Sem política e sem parentes",
    body: "Agentes políticos não podem integrar a diretoria, e é vedada a contratação remunerada de parentes dos diretores.",
    source: "Estatuto, art. 34 e art. 44",
  },
  {
    title: "Atendimento gratuito",
    body: "Os serviços são gratuitos. Só as vendas do bazar têm preço, e a renda delas volta para as atividades da APAC.",
    source: "Estatuto, art. 4º (§ 1º)",
  },
];
