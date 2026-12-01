import type { Metadata } from "next";
import { CategoryBreakdown } from "@/components/category-breakdown";
import { Documents } from "@/components/documents";
import { SiteFooter } from "@/components/donate-and-footer";
import { Faq } from "@/components/faq";
import { Governance } from "@/components/governance";
import { HowItWorks } from "@/components/how-it-works";
import { OpenData } from "@/components/open-data";
import { PortalHeader } from "@/components/portal-header";
import { RevenueBreakdown } from "@/components/revenue-breakdown";
import { org } from "@/lib/data";

export const metadata: Metadata = {
  title: `Prestação de contas 2025 | ${org.name}`,
  description: `Receitas, despesas, documentos, diretoria e regras da ${org.fullName}, de Linhares-ES.`,
};

export default function Transparencia() {
  return (
    <>
      <PortalHeader />
      <main id="conteudo" className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <header className="mx-auto max-w-3xl pt-10 text-center md:pt-14">
          <h1 className="text-4xl leading-tight text-primary-strong md:text-5xl">
            Prestação de contas 2025
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Valores do balancete analítico de {org.periodLabel}, fornecido pela
            contabilidade da {org.name}.
          </p>
        </header>
        <RevenueBreakdown />
        <CategoryBreakdown />
        <Documents />
        <OpenData />
        <HowItWorks />
        <Governance />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
