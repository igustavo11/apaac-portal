import { documents } from "@/lib/data";
import { Section } from "./ui";

export function Documents() {
  return (
    <Section id="documentos" title="Documentos">
      <ul className="mx-auto max-w-3xl border-b border-border">
        {documents.map((doc) => (
          <li key={doc.id} className="border-t border-border">
            <a
              href={doc.href}
              download
              className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4"
            >
              <span className="min-w-0 flex-1 basis-64">
                <span className="block text-lg font-semibold">{doc.title}</span>
                <span className="block text-sm text-muted-foreground">
                  {doc.period}
                </span>
              </span>
              <span className="font-semibold text-primary-strong underline underline-offset-4 group-hover:no-underline">
                Baixar {doc.meta}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
