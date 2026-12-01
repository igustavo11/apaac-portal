import { board, rules } from "@/lib/governance";
import { cardClass, Section } from "./ui";

export function Governance() {
  return (
    <Section id="governanca" title="Diretoria e regras">
      <h3 className="text-center text-2xl text-primary-strong md:text-3xl">
        Diretoria
      </h3>
      <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
        {board.map((member) => (
          <li key={member.name} className={cardClass}>
            <p className="font-display text-xl text-primary-strong">
              {member.name}
            </p>
            <p className="mt-1 text-muted-foreground">{member.role}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Conforme apresentação institucional de julho de 2026.
      </p>

      <h3 className="mt-14 text-center text-2xl text-primary-strong md:text-3xl">
        O que o estatuto garante
      </h3>
      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rules.map(({ title, body, source }) => (
          <li key={title} className={cardClass}>
            <p className="font-display text-xl text-primary-strong">{title}</p>
            <p className="mt-2 text-muted-foreground">{body}</p>
            <p className="mt-3 text-sm text-muted-foreground">{source}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
