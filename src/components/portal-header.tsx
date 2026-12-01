import Image from "next/image";
import Link from "next/link";
import { org } from "@/lib/data";
import { MobileMenu } from "./mobile-menu";
import { btnPrimary } from "./ui";

const NAV = [
  { href: "/#quem-somos", label: "Quem somos" },
  { href: "/#atividades", label: "Atividades" },
  { href: "/transparencia", label: "Prestação de contas" },
  { href: "/transparencia#documentos", label: "Documentos" },
  { href: "#contato", label: "Contato" },
] as const;

const navLink =
  "whitespace-nowrap rounded-full px-3 py-1.5 text-[0.8rem] font-semibold uppercase tracking-wide text-primary-strong hover:bg-muted";

const ctaClass = `${btnPrimary} min-h-10 px-5 py-2 text-sm`;

/** Barra única e compacta: logo, menu e um botão de doação. */
export function PortalHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/brand/apac-logo-256.png"
            alt="Logo da APAC, Associação de Prevenção e Atenção ao Câncer, Linhares - ES"
            width={40}
            height={40}
            loading="eager"
            className="size-10 shrink-0"
          />
          <span className="font-display text-lg leading-none">
            {org.name}
            <span className="mt-0.5 block font-sans text-xs font-normal text-muted-foreground">
              Portal da Transparência
            </span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden min-w-0 flex-1 xl:block">
          <ul className="flex items-center justify-center">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden xl:block">
          <Link href="/#ajudar" className={ctaClass}>
            Doe agora
          </Link>
        </div>

        <MobileMenu items={NAV} />
      </div>
    </header>
  );
}
