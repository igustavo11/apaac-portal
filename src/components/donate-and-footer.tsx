import Image from "next/image";
import Link from "next/link";
import { org } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { CopyPix } from "./copy-pix";

export function DonateCta() {
  return (
    <section
      id="ajudar"
      aria-labelledby="ajudar-titulo"
      className="scroll-mt-6 mt-6 mb-4 rounded-lg border-2 border-primary-strong bg-card p-6 text-primary-strong md:p-10"
    >
      <h2
        id="ajudar-titulo"
        className="max-w-3xl text-3xl leading-tight md:text-4xl"
      >
        Quer ajudar quem enfrenta o câncer em Linhares?
      </h2>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-4">
        <p>
          <span className="block text-sm font-semibold">
            Chave Pix oficial (CNPJ)
          </span>
          <span className="tabular block whitespace-nowrap font-display text-2xl md:text-3xl">
            {org.pixKey}
          </span>
          <span className="mt-1 block">Titular: {org.fullName}</span>
        </p>
        <CopyPix value={org.pixKey} />
      </div>
      <p className="mt-6 text-foreground">
        Para ser voluntário,{" "}
        <a
          href={org.whatsapp.href}
          className="font-semibold text-primary-strong underline underline-offset-4"
        >
          fale com a {org.name} pelo WhatsApp
        </a>
        .
      </p>
    </section>
  );
}

const FOOTER_LINKS = [
  { href: "/#quem-somos", label: "Quem somos" },
  { href: "/#atividades", label: "Atividades" },
  { href: "/transparencia", label: "Prestação de contas" },
  { href: "/transparencia#documentos", label: "Documentos" },
  { href: "/transparencia#governanca", label: "Diretoria e regras" },
  { href: "/#ajudar", label: "Como ajudar" },
] as const;

export function SiteFooter() {
  return (
    <footer id="contato" className="scroll-mt-6 mt-8 bg-deep text-on-deep">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-3 md:px-6 md:py-14">
        <div>
          <Image
            src="/brand/apac-logo-256.png"
            alt=""
            width={72}
            height={72}
            className="size-[72px] rounded-full bg-white p-1"
          />
          <p className="mt-4 font-display text-2xl">{org.fullName}</p>
          <p className="mt-1 text-on-deep-muted">CNPJ {org.cnpj}</p>
          <p className="mt-1 text-on-deep-muted">{org.address}</p>
          <p className="mt-3 text-on-deep-muted">
            <a
              href={`mailto:${org.email}`}
              className="underline underline-offset-4 hover:text-on-deep"
            >
              {org.email}
            </a>
          </p>
          <p className="mt-1 text-on-deep-muted">{org.phones.join(" / ")}</p>
          <p className="mt-3 text-on-deep-muted">
            WhatsApp{" "}
            <a
              href={org.whatsapp.href}
              className="underline underline-offset-4 hover:text-on-deep"
            >
              {org.whatsapp.label}
            </a>
          </p>
          <p className="mt-1 text-on-deep-muted">
            Instagram{" "}
            <a
              href={org.instagram.href}
              className="break-all underline underline-offset-4 hover:text-on-deep"
            >
              {org.instagram.label}
            </a>
          </p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="text-xl">Navegue</h2>
          <ul className="mt-3 grid gap-1">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-on-deep-muted underline-offset-4 hover:text-on-deep hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xl">Privacidade</h2>
          <p className="mt-3 text-on-deep-muted">
            O portal publica apenas números agregados, sem nome ou diagnóstico
            de pessoas atendidas. Quem aparece em uma foto e quiser retirá-la
            pode pedir por e-mail ou WhatsApp.
          </p>
          <p className="mt-3 text-sm text-on-deep-muted">
            Estatuto registrado em {formatDate(org.statuteRegistered)} no 1º
            Ofício de Registro Civil de Pessoas Jurídicas de Linhares-ES.
          </p>
        </div>
      </div>
    </footer>
  );
}
