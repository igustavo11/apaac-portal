import { Section } from "./ui";

/** Ciclo de prestação de contas descrito no estatuto (art. 18, 25, 27 e 32). */
const STEPS = [
  {
    title: "Balancete semestral",
    body: "O 1º tesoureiro apresenta à diretoria o balancete contábil da APAC a cada semestre.",
    source: "art. 25, III",
  },
  {
    title: "Parecer do conselho fiscal",
    body: "O conselho fiscal analisa a contabilidade a cada semestre e, em dezembro, apresenta o parecer contábil.",
    source: "art. 27, I",
  },
  {
    title: "Assembleia geral em dezembro",
    body: "Os associados apreciam a prestação de contas do ano anterior. A cada dois anos, também elegem a diretoria.",
    source: "art. 18, I",
  },
  {
    title: "Divulgação",
    body: "Relatórios, demonstrações financeiras e certidões são divulgados por edital na sede, e-mail, redes sociais, site e WhatsApp da APAC.",
    source: "art. 32, II",
  },
  {
    title: "Auditoria externa",
    body: "Quando necessário, auditores externos independentes verificam como os recursos foram aplicados.",
    source: "art. 32, III",
  },
] as const;

export function HowItWorks() {
  return (
    <Section id="como-funciona" title="Como as contas são prestadas">
      <ol className="mx-auto max-w-3xl">
        {STEPS.map((step) => (
          <li
            key={step.title}
            className="border-t border-border py-4 first:border-t-0 first:pt-0"
          >
            <p className="text-lg font-semibold">{step.title}</p>
            <p className="mt-1 text-muted-foreground">{step.body}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Estatuto, {step.source}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
