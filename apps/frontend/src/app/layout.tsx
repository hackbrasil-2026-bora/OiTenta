import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

// Fontes e pesos carregados pelo protótipo (design/web/source/Bora Landing Web.dc.html).
const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

// Ícone da aba: o Broto (src/app/icon.png e apple-icon.png, do ícone do app iOS, e favicon.ico, que
// substitui no cache do navegador o ícone antigo do Next).
export const metadata: Metadata = {
  title: "bora",
  description: "A IA quebra seus trabalhos em etapas, encaixa no seu calendário e te leva do zero ao foco.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fredoka.variable} ${nunito.variable}`}>
      <head>
        {/* Ícones Phosphor, mesma versão e CDN do protótipo. */}
        <link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css" />
        <link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/bold/style.css" />
        <link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/fill/style.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
