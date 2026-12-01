import Image from "next/image";
import { org } from "@/lib/data";
import { heroPhoto } from "@/lib/institution";
import { btnGhost, btnPrimary } from "./ui";

/** Abertura no padrão do site da AFECC: título e foto grande lado a lado. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="grid grid-cols-1 items-center gap-8 pt-8 md:pt-10 lg:grid-cols-12"
    >
      <div className="lg:col-span-5">
        <h1
          id="hero-titulo"
          className="text-4xl leading-[1.1] text-primary-strong md:text-5xl"
        >
          Para onde vai cada real doado
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          A {org.fullName}, de Linhares-ES, mostra de onde vem o dinheiro, em
          que ele é aplicado e os documentos que comprovam cada número.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#ajudar" className={btnPrimary}>
            Doar por Pix
          </a>
          <a
            href="/documentos/balancete-2025.pdf"
            download
            className={btnGhost}
          >
            Baixar balancete 2025
          </a>
        </div>
      </div>
      <Image
        src={heroPhoto.src}
        alt={heroPhoto.alt}
        width={heroPhoto.width}
        height={heroPhoto.height}
        preload
        sizes="(min-width: 1024px) 40rem, 100vw"
        className="h-auto w-full rounded-lg lg:col-span-7"
      />
    </section>
  );
}
