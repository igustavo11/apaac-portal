import type { Metadata, Viewport } from "next";
import { Raleway, Work_Sans } from "next/font/google";
import { org } from "@/lib/data";
import "./globals.css";

const work = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: `Portal da Transparência | ${org.name}`,
  description:
    "Portal da Transparência da APAC, Associação de Prevenção e Atenção ao Câncer de Linhares-ES: veja quanto recebemos, onde cada real foi aplicado e acesse as prestações de contas.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${work.variable} ${raleway.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="sr-only rounded-full bg-primary-strong px-5 py-3 font-semibold text-on-primary-strong focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
