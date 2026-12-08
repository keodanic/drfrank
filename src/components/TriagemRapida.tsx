"use client";

import { ArrowRight } from "lucide-react";
import { useBeneficio } from "@/components/BeneficioProvider";
import { beneficios } from "@/data/escritorio";

export function TriagemRapida() {
  const { avaliarBeneficio } = useBeneficio();
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {beneficios.map((b) => (
        <li key={b.id}>
          <button
            type="button"
            onClick={() => avaliarBeneficio(b.id)}
            className="group flex h-full w-full items-start justify-between gap-4 rounded-[2px] border border-parchment/12 bg-slate p-6 text-left transition-colors hover:border-gold"
          >
            <span>
              <span className="block font-mono text-[12px] tracking-[0.16em] text-gold">{b.codigo}{" //"}</span>
              <span className="mt-3 block text-base leading-relaxed tracking-normal text-parchment md:text-[17px]">
                {b.triagem}
              </span>
            </span>
            <ArrowRight
              className="mt-7 h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        </li>
      ))}
    </ul>
  );
}
