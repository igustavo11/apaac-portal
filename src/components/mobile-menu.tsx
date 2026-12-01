"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { btnPrimary } from "./ui";

type MobileMenuProps = {
  items: readonly { href: string; label: string }[];
};

/** Menu do celular. Fecha quando um destino é escolhido ou com Esc. */
export function MobileMenu({ items }: MobileMenuProps) {
  function close(element: HTMLElement) {
    element.closest("details")?.removeAttribute("open");
  }

  return (
    <details
      className="relative ml-auto xl:hidden"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.currentTarget.removeAttribute("open");
        event.currentTarget.querySelector("summary")?.focus();
      }}
    >
      <summary className="flex size-11 list-none items-center justify-center rounded-full bg-muted text-primary-strong [&::-webkit-details-marker]:hidden">
        <Menu aria-hidden="true" className="size-6" />
        <span className="sr-only">Abrir menu de navegação</span>
      </summary>
      <nav
        aria-label="Principal (celular)"
        className="absolute right-0 top-13 z-40 w-72 rounded-md border border-border bg-card p-3 shadow-soft"
      >
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={(event) => close(event.currentTarget)}
                className="block rounded-full px-4 py-3 font-semibold uppercase tracking-wide text-primary-strong hover:bg-muted"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-2">
            <Link
              href="/#ajudar"
              onClick={(event) => close(event.currentTarget)}
              className={`${btnPrimary} w-full`}
            >
              Doe agora
            </Link>
          </li>
        </ul>
      </nav>
    </details>
  );
}
