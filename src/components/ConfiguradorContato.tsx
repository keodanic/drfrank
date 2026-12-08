"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useBeneficio } from "@/components/BeneficioProvider";
import { estilosBotao } from "@/components/ui";
import { assuntosContato, modalidades, whatsappLink, type BeneficioId } from "@/data/escritorio";

type Modalidade = (typeof modalidades)[number]["id"];

const idsValidos = new Set<string>(assuntosContato.map((a) => a.id));

const semInscricao = () => () => {};
function lerBeneficioDaUrl(): string | null {
  const valor = new URLSearchParams(window.location.search).get("beneficio");
  return valor && idsValidos.has(valor) ? valor : null;
}

const rotuloCampo = "block font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-charcoal";
const campo =
  "mt-2 w-full rounded-[2px] border border-line bg-linen px-4 py-3.5 text-base text-charcoal placeholder:text-muted focus:border-bordeaux focus:outline-none focus-visible:outline-none";

export function ConfiguradorContato() {
  const { selecao } = useBeneficio();
  const beneficioDaUrl = useSyncExternalStore(semInscricao, lerBeneficioDaUrl, () => null);

  const [assuntoEscolhido, setAssuntoEscolhido] = useState<BeneficioId | "">("");
  const [seqAplicado, setSeqAplicado] = useState(0);
  const [modalidade, setModalidade] = useState<Modalidade>("online");
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [situacao, setSituacao] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  // Pré-seleção vinda da Triagem Rápida ou dos CTAs de Benefícios.
  if (selecao && selecao.seq !== seqAplicado) {
    setSeqAplicado(selecao.seq);
    setAssuntoEscolhido(selecao.id);
  }

  const assunto = (assuntoEscolhido || beneficioDaUrl || "") as BeneficioId | "";
  const rotuloAssunto = assuntosContato.find((a) => a.id === assunto)?.rotulo;
  const rotuloModalidade = modalidades.find((m) => m.id === modalidade)?.rotulo;

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!assunto) {
      setErro("Selecione o benefício ou assunto que deseja avaliar.");
      return;
    }
    if (!nome.trim()) {
      setErro("Informe o seu nome para que possamos lhe responder.");
      return;
    }
    setErro(null);

    const linhas = [
      "Olá, Dr. Frank Robson! Gostaria de um pré-atendimento.",
      "",
      `• Assunto: ${rotuloAssunto}`,
      `• Modalidade: ${rotuloModalidade}`,
      `• Nome: ${nome.trim()}`,
      cidade.trim() ? `• Cidade / Estado: ${cidade.trim()}` : null,
      situacao.trim() ? `• Situação: ${situacao.trim()}` : null,
      "",
      "(Mensagem enviada pelo site Frank Robson Advocacia)",
    ].filter((l): l is string => l !== null);

    window.open(whatsappLink(linhas.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={enviar} noValidate className="space-y-8" aria-describedby={erro ? "erro-formulario" : undefined}>
      <fieldset>
        <legend className={rotuloCampo}>1. Benefício ou assunto *</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {assuntosContato.map((a) => {
            const ativo = assunto === a.id;
            return (
              <label
                key={a.id}
                className={`flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3.5 text-base transition-colors ${
                  ativo ? "border-bordeaux bg-linen text-charcoal" : "border-line bg-linen/60 text-ink hover:border-charcoal/40"
                }`}
              >
                <input
                  type="radio"
                  name="assunto"
                  value={a.id}
                  checked={ativo}
                  onChange={() => setAssuntoEscolhido(a.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                    ativo ? "border-bordeaux bg-bordeaux text-linen" : "border-charcoal/30"
                  }`}
                >
                  {ativo && <Check className="h-3.5 w-3.5" strokeWidth={1.5} />}
                </span>
                {a.rotulo}
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className={rotuloCampo}>2. Modalidade de atendimento</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {modalidades.map((m) => {
            const ativo = modalidade === m.id;
            return (
              <label
                key={m.id}
                className={`flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3.5 text-base transition-colors ${
                  ativo ? "border-bordeaux bg-linen text-charcoal" : "border-line bg-linen/60 text-ink hover:border-charcoal/40"
                }`}
              >
                <input
                  type="radio"
                  name="modalidade"
                  value={m.id}
                  checked={ativo}
                  onChange={() => setModalidade(m.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 rounded-full border ${ativo ? "border-[5px] border-bordeaux" : "border-charcoal/30"}`}
                />
                {m.rotulo}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className={rotuloCampo}>
            Seu nome *
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={campo}
          />
        </div>
        <div>
          <label htmlFor="cidade" className={rotuloCampo}>
            Cidade / Estado
          </label>
          <input
            id="cidade"
            name="cidade"
            type="text"
            autoComplete="address-level2"
            placeholder="Ex.: Timon - MA"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            className={campo}
          />
        </div>
      </div>

      <div>
        <label htmlFor="situacao" className={rotuloCampo}>
          Conte brevemente sua situação
        </label>
        <textarea
          id="situacao"
          name="situacao"
          rows={5}
          placeholder="Ex.: pedido novo, benefício negado, dúvida sobre documentos"
          value={situacao}
          onChange={(e) => setSituacao(e.target.value)}
          className={`${campo} resize-y leading-relaxed`}
        />
      </div>

      {erro && (
        <p id="erro-formulario" role="alert" className="border-l-2 border-bordeaux bg-linen px-4 py-3 text-base tracking-normal text-bordeaux">
          {erro}
        </p>
      )}

      <div className="space-y-4">
        <button type="submit" className={`${estilosBotao.primario} w-full sm:w-auto`}>
          Enviar mensagem no WhatsApp
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
        <p className="text-base leading-relaxed tracking-normal text-muted">
          A mensagem é montada aqui e aberta no seu WhatsApp. Nada é enviado antes de você confirmar no aplicativo.
        </p>
      </div>
    </form>
  );
}
