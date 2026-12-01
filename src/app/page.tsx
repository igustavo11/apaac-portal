import { About } from "@/components/about";
import { Activities } from "@/components/activities";
import { DonateCta, SiteFooter } from "@/components/donate-and-footer";
import { Hero } from "@/components/hero";
import { KpiBand } from "@/components/kpi-band";
import { PortalHeader } from "@/components/portal-header";

export default function Home() {
  return (
    <>
      <PortalHeader />
      <main id="conteudo" className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <Hero />
        <KpiBand />
        <About />
        <Activities />
        <DonateCta />
      </main>
      <SiteFooter />
    </>
  );
}
