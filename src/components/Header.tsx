"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { MonogramFR } from "@/components/MonogramFR";
import { escritorio, navegacao, whatsappLink } from "@/data/escritorio";

function isAtivo(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [menuAberto, setMenuAberto] = useState(false);
  const [paginaDoMenu, setPaginaDoMenu] = useState(pathname);

  // Fecha o menu mobile ao trocar de página (ajuste de estado durante a renderização).
  if (paginaDoMenu !== pathname) {
    setPaginaDoMenu(pathname);
    setMenuAberto(false);
  }

  // Rolagem suave ao topo a cada troca de página (ou até a âncora, quando houver).
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const alvo = hash ? document.getElementById(hash) : null;
    if (alvo) {
      alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-charcoal font-mono text-[11px] uppercase tracking-[0.08em] text-on-dark-muted">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 lg:px-8">
          <span>
            <span className="text-gold">{escritorio.oab}</span>
            <span className="hidden sm:inline"> • Direito Previdenciário (INSS)</span>
          </span>
          <span className="hidden text-right md:inline">
            Timon - MA • Atuação no Maranhão, Piauí e online • Seg–Sáb 08h às 18h
          </span>
          <span className="md:hidden">Seg–Sáb 08h–18h</span>
        </div>
      </div>

      {/* Header principal */}
      <div className="border-b border-line bg-linen/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
          <Link href="/" scroll={false} className="flex items-center gap-3" aria-label="Frank Robson Advocacia — página inicial">
            <MonogramFR />
            <span className="flex flex-col">
              <span className="font-serif text-base tracking-[0.06em] text-charcoal">FRANK ROBSON</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Advocacia Previdenciária
              </span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navegacao.map((item) => {
                const ativo = isAtivo(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      scroll={false}
                      aria-current={ativo ? "page" : undefined}
                      className={`whitespace-nowrap border-b-2 pb-1 text-[13px] font-medium uppercase tracking-[0.1em] transition-colors ${
                        ativo
                          ? "border-bordeaux text-charcoal"
                          : "border-transparent text-ink hover:text-bordeaux"
                      }`}
                    >
                      {item.rotulo}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
            <a
              href={escritorio.contato.telefoneHref}
              className="flex items-center gap-2 whitespace-nowrap font-mono text-[13px] text-charcoal hover:text-bordeaux"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              {escritorio.contato.telefoneFormatado}
            </a>
            <a
              href={whatsappLink("Olá, Dr. Frank Robson! Gostaria de orientação sobre um benefício do INSS.")}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-[2px] bg-bordeaux px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-linen transition-colors hover:bg-bordeaux-deep"
            >
              Falar no WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuAberto((v) => !v)}
            aria-expanded={menuAberto}
            aria-controls="menu-mobile"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-charcoal/20 text-charcoal xl:hidden"
          >
            {menuAberto ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>

        {menuAberto && (
          <nav id="menu-mobile" aria-label="Navegação mobile" className="border-t border-line bg-linen xl:hidden">
            <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3">
              {navegacao.map((item) => {
                const ativo = isAtivo(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      scroll={false}
                      onClick={() => setMenuAberto(false)}
                      aria-current={ativo ? "page" : undefined}
                      className={`flex items-center border-l-2 py-3.5 pl-4 text-base font-medium uppercase tracking-[0.08em] ${
                        ativo ? "border-bordeaux text-charcoal" : "border-transparent text-ink"
                      }`}
                    >
                      {item.rotulo}
                    </Link>
                  </li>
                );
              })}
              <li className="mt-3 flex flex-col gap-3 border-t border-line pt-4">
                <a
                  href={escritorio.contato.telefoneHref}
                  className="flex items-center gap-2 font-mono text-base text-charcoal"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  {escritorio.contato.telefoneFormatado}
                </a>
                <a
                  href={whatsappLink("Olá, Dr. Frank Robson! Gostaria de orientação sobre um benefício do INSS.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[2px] bg-bordeaux px-5 py-3.5 text-center text-sm font-semibold uppercase tracking-[0.1em] text-linen hover:bg-bordeaux-deep"
                >
                  Falar no WhatsApp
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
