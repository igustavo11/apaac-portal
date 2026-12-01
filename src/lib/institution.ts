/**
 * Conteúdo institucional tirado do Portfólio 2025 e da Apresentação de julho
 * de 2026 da APAC. A página inicial mostra só o essencial; o resto está no
 * portfólio, disponível para download. As fotos em public/fotos não têm
 * metadados de câmera ou localização.
 */

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const photo = (
  name: string,
  width: number,
  height: number,
  alt: string,
): Photo => ({ src: `/fotos/${name}.jpg`, width, height, alt });

export const heroPhoto = photo(
  "grupo-outubro-rosa",
  1280,
  720,
  "Grupo de mulheres vestidas de rosa, reunidas em frente à sede da APAC",
);

export const headquartersPhoto = photo(
  "sede",
  771,
  582,
  "Fachada azul e branca da sede da APAC, na Avenida Governador Lindenberg, 610",
);

export const facts = [
  { label: "Fundação", value: "2006" },
  {
    label: "Utilidade pública municipal",
    value: "2009, Lei nº 2.874",
  },
  { label: "Pessoas atendidas em julho de 2026", value: "59" },
] as const;

export const projects: readonly { name: string; photo: Photo }[] = [
  {
    name: "Meu Lugar de Fala",
    photo: photo(
      "meu-lugar-de-fala",
      935,
      562,
      "Participantes em pé, lado a lado, em uma sala da APAC",
    ),
  },
  {
    name: "Mãos que Transformam",
    photo: photo(
      "maos-que-transformam",
      900,
      564,
      "Mulheres pintando tecidos em uma mesa com tintas e pincéis",
    ),
  },
  {
    name: "Ritmo de Vida",
    photo: photo(
      "ritmo-de-vida",
      928,
      563,
      "Grupo fazendo alongamento sentado em roda",
    ),
  },
];

export const otherActivities = [
  "Vida em Movimento (Pilates gratuito e orientado)",
  "Beleza Sem Limites (salão de beleza comunitário)",
  "Cores que Curam",
  "Papo de Saúde",
  "Fé em Movimento",
  "Conhecendo os Meus Direitos",
  "Mesa com Propósito",
] as const;
