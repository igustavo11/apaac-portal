import Image from "next/image";
import { org } from "@/lib/data";
import { otherActivities, projects } from "@/lib/institution";
import { Section } from "./ui";

const list = new Intl.ListFormat("pt-BR").format(otherActivities);

export function Activities() {
  return (
    <Section id="atividades" title={`O que a ${org.name} faz`}>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {projects.map(({ name, photo }) => (
          <li key={name}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 640px) 33vw, 100vw"
              className="aspect-16/10 w-full rounded-lg object-cover"
            />
            <p className="mt-3 font-display text-lg font-semibold text-primary-strong">
              {name}
            </p>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-3xl text-center text-muted-foreground">
        Também há {list}.
      </p>
    </Section>
  );
}
