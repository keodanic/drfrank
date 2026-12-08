import type { Metadata } from "next";
import { JetBrains_Mono, Libre_Baskerville, Work_Sans } from "next/font/google";
import { BeneficioProvider } from "@/components/BeneficioProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { escritorio } from "@/data/escritorio";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const descricao =
  "Dr. Frank Robson — OAB/MA 22.988. Advocacia previdenciária em Timon - MA, com atendimento no Maranhão, Piauí e online: BPC/LOAS, Salário-Maternidade, Aposentadoria, Auxílio-Doença, Auxílio-Acidente e Pensão por Morte.";

/**
 * URL pública do site — o WhatsApp só exibe a capa se og:image for um endereço absoluto e público.
 * Prioridade: NEXT_PUBLIC_SITE_URL (domínio próprio) → domínio de produção da Vercel → localhost.
 */
function urlDoSite(): URL {
  if (process.env.NEXT_PUBLIC_SITE_URL) return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  if (process.env.VERCEL_URL) return new URL(`https://${process.env.VERCEL_URL}`);
  return new URL("http://localhost:3000");
}

// Título e descrição curtos: o WhatsApp mostra o título em negrito e ~2 linhas de descrição.
const tituloCompartilhamento = `${escritorio.nomeEscritorio} | Timon - MA`;
const descricaoCompartilhamento =
  "Dr. Frank Robson (OAB/MA 22.988). Direito Previdenciário: BPC/LOAS, Aposentadoria, Salário-Maternidade, Auxílio-Doença e Pensão por Morte. Timon - MA e online.";

export const metadata: Metadata = {
  metadataBase: urlDoSite(),
  title: {
    default: `${escritorio.nomeProfissional} | ${escritorio.nomeEscritorio} — Direito Previdenciário`,
    template: `%s | ${escritorio.nomeEscritorio}`,
  },
  description: descricao,
  authors: [{ name: escritorio.nomeCompleto }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: escritorio.nomeEscritorio,
    title: tituloCompartilhamento,
    description: descricaoCompartilhamento,
  },
  twitter: {
    card: "summary_large_image",
    title: tituloCompartilhamento,
    description: descricaoCompartilhamento,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${libreBaskerville.variable} ${workSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-parchment font-sans text-ink">
        <BeneficioProvider>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-charcoal focus:px-4 focus:py-3 focus:text-parchment"
          >
            Pular para o conteúdo
          </a>
          <Header />
          <main id="conteudo" className="flex-1">
            {children}
          </main>
          <Footer />
        </BeneficioProvider>
      </body>
    </html>
  );
}
