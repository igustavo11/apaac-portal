import Image from "next/image";
import { documents, org } from "@/lib/data";
import { facts, headquartersPhoto } from "@/lib/institution";
import { Section } from "./ui";

const portfolio = documents.find((doc) => doc.id === "portfolio-2025");

export function About() {
  return (
    <Section id="quem-somos" title="Quem somos">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Image
          src={headquartersPhoto.src}
          alt={headquartersPhoto.alt}
          width={headquartersPhoto.width}
          height={headquartersPhoto.height}
          sizes="(min-width: 1024px) 34rem, 100vw"
          className="h-auto w-full rounded-lg"
        />
        <div>
          <p className="text-lg">
            A {org.name} acolhe pessoas em situação de vulnerabilidade social,
            com prioridade para quem está em tratamento de câncer e seus
            familiares. O atendimento é gratuito e complementa a área da saúde,
            sem substituir diagnóstico, tratamento ou acompanhamento clínico.
          </p>
          <dl className="mt-5">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-wrap justify-between gap-x-4 border-t border-border py-3"
              >
                <dt className="text-muted-foreground">{fact.label}</dt>
                <dd className="tabular font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-border pt-4">
            Para ser atendido, procure a {org.name} ou peça encaminhamento no
            CRAS, CREAS, hospital ou Unidade de Saúde da Família.
          </p>
          {portfolio ? (
            <p className="mt-4">
              <a
                href={portfolio.href}
                download
                className="inline-flex min-h-11 items-center font-semibold text-primary-strong underline underline-offset-4"
              >
                Baixar o portfólio completo ({portfolio.meta})
              </a>
            </p>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
