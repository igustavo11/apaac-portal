import type { ReactNode } from "react";

const BTN =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors duration-200";

export const btnPrimary = `${BTN} bg-primary-strong text-on-primary-strong hover:opacity-90`;
export const btnGhost = `${BTN} border-2 border-primary-strong text-primary-strong hover:bg-muted`;

/** Cartão branco com borda fina, como os cartões de projetos do site da AFECC. */
export const cardClass =
  "rounded-lg border border-border bg-soft-accent p-6 text-on-soft-accent";

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

/**
 * Seção ao estilo do site da AFECC: título grande e centralizado,
 * com o conteúdo em largura total logo abaixo.
 */
export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="scroll-mt-6 py-10 md:py-14"
    >
      <header className="mx-auto max-w-3xl text-center">
        <h2
          id={`${id}-titulo`}
          className="text-3xl leading-tight text-primary-strong md:text-4xl"
        >
          {title}
        </h2>
        {intro ? (
          <p className="mx-auto mt-3 max-w-prose text-lg text-muted-foreground">
            {intro}
          </p>
        ) : null}
      </header>
      <div className="mt-8">{children}</div>
    </section>
  );
}
