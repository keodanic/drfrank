import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { BotaoLink, Container, Destaque, Eyebrow, InnerHero } from "@/components/ui";
import { escritorio } from "@/data/escritorio";

export const metadata: Metadata = {
  title: "Como Funciona",
  description:
    "Do primeiro contato ao acompanhamento no INSS: conheça as 4 etapas do atendimento previdenciário, presencial em Timon - MA ou online no Maranhão e Piauí.",
};

const etapas = [
  {
    codigo: "01",
    titulo: "Escuta e Triagem",
    texto: "Você envia sua dúvida pelo WhatsApp ou visita o escritório em Timon. Ouvimos a sua história com calma.",
  },
  {
    codigo: "02",
    titulo: "Análise Documental",
    texto: "Revisão cuidadosa do CNIS, laudos, provas rurais ou cartas de indeferimento, para entender o seu caso por inteiro.",
  },
  {
    codigo: "03",
    titulo: "Estratégia Jurídica",
    texto:
      "Definição clara do caminho mais adequado: requerimento administrativo, recurso ou ação judicial no TRF-1.",
  },
  {
    codigo: "04",
    titulo: "Acompanhamento Próximo",
    texto: "Atualizações em linguagem simples sobre cada passo do processo, até a decisão.",
  },
];

const presencial = [
  "Atendimento de segunda a sábado — inclusive aos sábados, para quem trabalha durante a semana",
  "Conversa olho no olho e conferência dos documentos originais",
  `Endereço de fácil acesso: ${escritorio.endereco.logradouro}, ${escritorio.endereco.bairro}`,
];

const online = [
  "Atendimento pelo WhatsApp para todo o Maranhão e o Piauí",
  "Envio de documentos por foto ou PDF, sem precisar se deslocar",
  "Mesmo cuidado na análise e explicação de cada etapa",
];

export default function ComoFunciona() {
  return (
    <>
      <InnerHero trilha="Como Funciona" apoio="Quatro etapas, explicadas sem juridiquês.">
        Do primeiro contato ao <Destaque tom="escuro">acompanhamento</Destaque> no INSS
      </InnerHero>

      <section className="bg-parchment py-20 lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow>A Jornada do Segurado</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal md:text-[40px]">
              Você sabe <Destaque>o que acontece</Destaque> em cada etapa
            </h2>
          </div>
          <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {etapas.map((etapa) => (
              <li key={etapa.codigo} className="border-t-2 border-bordeaux bg-linen p-7">
                <span className="font-mono text-[13px] tracking-[0.12em] text-bordeaux">{etapa.codigo}{" //"}</span>
                <h3 className="mt-4 font-serif text-xl text-charcoal">{etapa.titulo}</h3>
                <p className="mt-4 text-base leading-relaxed tracking-normal text-ink">{etapa.texto}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-charcoal py-20 lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow tom="escuro">Formas de Atendimento</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-parchment md:text-[40px]">
              Presencial em Timon ou <Destaque tom="escuro">100% online</Destaque>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-[2px] border border-gold/26 border-t-2 border-t-gold bg-slate p-8">
              <MapPin className="h-7 w-7 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 font-serif text-2xl text-parchment">Presencial — Timon/MA</h3>
              <p className="mt-2 font-mono text-[13px] tracking-[0.08em] text-on-dark-muted">{escritorio.endereco.completo}</p>
              <ul className="mt-6 space-y-3">
                {presencial.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed tracking-normal text-on-dark-body">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 font-mono text-base tracking-normal text-parchment">
                <Clock className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                {escritorio.horario.resumido}
              </p>
            </div>

            <div className="rounded-[2px] border border-gold/26 border-t-2 border-t-gold bg-slate p-8">
              <Phone className="h-7 w-7 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 font-serif text-2xl text-parchment">Online — Maranhão e Piauí</h3>
              <p className="mt-2 font-mono text-[13px] tracking-[0.08em] text-on-dark-muted">
                WhatsApp {escritorio.contato.telefoneFormatado}
              </p>
              <ul className="mt-6 space-y-3">
                {online.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed tracking-normal text-on-dark-body">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 font-mono text-base tracking-normal text-parchment">
                <Clock className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                Respostas no horário de atendimento
              </p>
            </div>
          </div>

          <div className="mt-12">
            <BotaoLink href="/contato">Iniciar meu atendimento</BotaoLink>
          </div>
        </Container>
      </section>
    </>
  );
}
