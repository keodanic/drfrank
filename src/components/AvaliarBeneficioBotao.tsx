"use client";

import { ArrowRight } from "lucide-react";
import { useBeneficio } from "@/components/BeneficioProvider";
import { estilosBotao } from "@/components/ui";
import type { BeneficioId } from "@/data/escritorio";

/** CTA que abre a página de Contato com o benefício já pré-selecionado. */
export function AvaliarBeneficioBotao({
  id,
  variante = "primario",
  children = "Avaliar este benefício no WhatsApp",
}: {
  id: BeneficioId;
  variante?: keyof typeof estilosBotao;
  children?: React.ReactNode;
}) {
  const { avaliarBeneficio } = useBeneficio();
  return (
    <button type="button" onClick={() => avaliarBeneficio(id)} className={estilosBotao[variante]}>
      {children}
      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
