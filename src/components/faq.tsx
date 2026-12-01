import { ChevronDown } from "lucide-react";
import { categoryTotals, org } from "@/lib/data";
import { formatBRL, formatDate, formatPercent } from "@/lib/format";
import { Section } from "./ui";

const servicos = categoryTotals.find((c) => c.id === "servicos");
const gerais = categoryTotals.find((c) => c.id === "gerais");

const QUESTIONS: readonly { q: string; a: string }[] = [
  {
    q: "Quem a APAC atende?",
    a: "Pessoas diagnosticadas com câncer, seus familiares e cuidadores, com prioridade para quem está em situação de vulnerabilidade social, sem distinção de raça, cor, gênero, religião, orientação sexual ou ideologia política (estatuto, art. 2º e 3º).",
  },
  {
    q: "O atendimento é pago?",
    a: "Não. Os serviços são gratuitos. Só as vendas do bazar têm preço, e a renda delas é usada nas atividades da APAC (art. 4º, § 1º).",
  },
  {
    q: "De onde vem o dinheiro?",
    a: "O estatuto prevê doações, mensalidades de associados, parcerias com empresas e órgãos públicos, emendas parlamentares, bazar, leilões, sorteios, rifas e rendimentos de aplicações (art. 29 e 31). Em 2025, o balancete registra doações, bazar, rendimentos e uma conta de outras entradas. A divisão está na seção Receitas.",
  },
  {
    q: "Por que as despesas têm nomes contábeis?",
    a:
      servicos && gerais
        ? `Porque a seção Despesas reproduz o balancete da contabilidade, sem reclassificar. Serviços prestados por terceiros (${formatPercent(servicos.share)}, ${formatBRL(servicos.amount)}) e despesas gerais (${formatPercent(gerais.share)}, ${formatBRL(gerais.amount)}) são os maiores grupos. O detalhe de cada lançamento ainda não está publicado aqui. Os dirigentes não são remunerados (art. 16, § único).`
        : "A seção Despesas reproduz o balancete da contabilidade, sem reclassificar.",
  },
  {
    q: "Quando as contas são aprovadas?",
    a: "A assembleia geral ordinária acontece todo mês de dezembro e aprecia a prestação de contas do ano anterior (art. 18, I). Antes disso, o conselho fiscal apresenta o parecer contábil (art. 27, I).",
  },
  {
    q: "Aparecem dados de pacientes aqui?",
    a: "Nenhum nome ou diagnóstico é publicado, e o perfil das pessoas atendidas aparece só em totais. Há fotos de atividades da APAC. Quem aparece em uma delas e quiser retirá-la pode pedir por e-mail ou WhatsApp.",
  },
  {
    q: "Com que frequência os dados são atualizados?",
    a: `O estatuto exige balancete semestral. O balancete mais recente publicado aqui cobre ${org.periodLabel}. Última atualização do portal: ${formatDate(org.lastUpdated)}.`,
  },
  {
    q: "Como faço uma pergunta sobre as contas?",
    a: `Fale com a APAC pelo WhatsApp ${org.whatsapp.label}, pelo e-mail ${org.email} ou pelos telefones ${org.phones.join(" e ")}.`,
  },
];

export function Faq() {
  return (
    <Section id="perguntas" title="Perguntas frequentes">
      <div className="mx-auto max-w-3xl border-b border-border">
        {QUESTIONS.map(({ q, a }) => (
          <details key={q} className="group border-t border-border">
            <summary className="flex min-h-12 list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-primary-strong transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="max-w-prose pb-5 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
