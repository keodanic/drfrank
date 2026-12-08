import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Tom = "claro" | "escuro";

export function Eyebrow({ children, tom = "claro", className = "" }: { children: React.ReactNode; tom?: Tom; className?: string }) {
  return (
    <span
      className={`block font-mono text-[12px] font-medium uppercase tracking-[0.16em] ${
        tom === "claro" ? "text-bordeaux" : "text-gold"
      } ${className}`}
    >
      {children}
    </span>
  );
}

/** Destaque editorial em itálico: vinho sobre claro, dourado fosco sobre escuro. */
export function Destaque({ children, tom = "claro" }: { children: React.ReactNode; tom?: Tom }) {
  return <span className={`font-normal italic ${tom === "claro" ? "text-bordeaux" : "text-gold"}`}>{children}</span>;
}

export function Fio({ tom = "claro", className = "" }: { tom?: Tom; className?: string }) {
  return <span aria-hidden="true" className={`block h-px w-12 ${tom === "claro" ? "bg-bordeaux" : "bg-gold"} ${className}`} />;
}

export function InnerHero({ trilha, children, apoio }: { trilha: string; children: React.ReactNode; apoio?: string }) {
  return (
    <section className="bg-charcoal">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <nav aria-label="Trilha de navegação" className="font-mono text-[12px] uppercase tracking-[0.16em] text-on-dark-muted">
          <Link href="/" scroll={false} className="hover:text-gold-light">
            Início
          </Link>
          <span className="mx-2 text-gold">/</span>
          <span aria-current="page" className="text-parchment">
            {trilha}
          </span>
        </nav>
        <h1 className="mt-6 max-w-4xl font-serif text-3xl leading-[1.14] text-parchment sm:text-4xl lg:text-[48px]">{children}</h1>
        {apoio && <p className="mt-6 max-w-2xl font-mono text-base tracking-normal text-on-dark-body">{apoio}</p>}
      </div>
    </section>
  );
}

const baseBotao =
  "inline-flex items-center justify-center gap-2 rounded-[2px] px-6 py-4 text-[14px] font-semibold uppercase tracking-[0.1em] transition-colors";

export const estilosBotao = {
  primario: `${baseBotao} bg-bordeaux text-linen hover:bg-bordeaux-deep`,
  secundarioClaro: `${baseBotao} border border-charcoal/30 text-charcoal hover:border-bordeaux hover:text-bordeaux`,
  secundarioEscuro: `${baseBotao} border border-gold/50 text-parchment hover:border-gold hover:text-gold-light`,
};

export function BotaoLink({
  href,
  variante = "primario",
  children,
  className = "",
}: {
  href: string;
  variante?: keyof typeof estilosBotao;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} scroll={false} className={`${estilosBotao[variante]} ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
    </Link>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 lg:px-8 ${className}`}>{children}</div>;
}
