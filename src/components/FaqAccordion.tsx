"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { faq } from "@/data/escritorio";

export function FaqAccordion() {
  const [aberto, setAberto] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-parchment/12 border-y border-parchment/12">
      {faq.map((item, i) => {
        const estaAberto = aberto === i;
        const botaoId = `${baseId}-botao-${i}`;
        const painelId = `${baseId}-painel-${i}`;
        return (
          <div key={item.pergunta}>
            <h3>
              <button
                id={botaoId}
                type="button"
                aria-expanded={estaAberto}
                aria-controls={painelId}
                onClick={() => setAberto(estaAberto ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-lg leading-snug text-parchment transition-colors hover:text-gold-light md:text-xl"
              >
                {item.pergunta}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gold transition-transform ${estaAberto ? "rotate-180" : ""}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div id={painelId} role="region" aria-labelledby={botaoId} hidden={!estaAberto} className="pb-7 pr-10">
              <p className="max-w-3xl text-base leading-relaxed tracking-normal text-on-dark-body md:text-[17px]">
                {item.resposta}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
