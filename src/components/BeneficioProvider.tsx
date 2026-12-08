"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { BeneficioId } from "@/data/escritorio";

type Selecao = { id: BeneficioId; seq: number } | null;

type Ctx = {
  selecao: Selecao;
  /** Pré-seleciona o benefício e abre a página de Contato. */
  avaliarBeneficio: (id: BeneficioId) => void;
};

const BeneficioContext = createContext<Ctx | null>(null);

export function BeneficioProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [selecao, setSelecao] = useState<Selecao>(null);

  const avaliarBeneficio = useCallback(
    (id: BeneficioId) => {
      setSelecao((atual) => ({ id, seq: (atual?.seq ?? 0) + 1 }));
      router.push(`/contato?beneficio=${id}`, { scroll: false });
    },
    [router],
  );

  const value = useMemo(() => ({ selecao, avaliarBeneficio }), [selecao, avaliarBeneficio]);

  return <BeneficioContext.Provider value={value}>{children}</BeneficioContext.Provider>;
}

export function useBeneficio() {
  const ctx = useContext(BeneficioContext);
  if (!ctx) throw new Error("useBeneficio deve ser usado dentro de <BeneficioProvider>");
  return ctx;
}
