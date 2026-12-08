import type { Metadata } from "next";
import { Check, Scale } from "lucide-react";
import { AvaliarBeneficioBotao } from "@/components/AvaliarBeneficioBotao";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Container, Destaque, Eyebrow, InnerHero } from "@/components/ui";
import { atuacaoComplementar, beneficios } from "@/data/escritorio";

export const metadata: Metadata = {
  title: "Benefícios do INSS",
  description:
    "Guia didático sobre BPC/LOAS, Salário-Maternidade, Aposentadoria urbana e rural, Auxílio-Doença, Auxílio-Acidente e Pensão por Morte, com documentos essenciais e perguntas frequentes.",
};

export default function Beneficios() {
  return (
    <>
      <InnerHero trilha="Benefícios do INSS" apoio="Quem costuma ter direito, erros comuns e os documentos que fazem diferença.">
        Guia claro dos seus <Destaque tom="escuro">direitos no INSS</Destaque>
      </InnerHero>

      {beneficios.map((b, i) => {
        const escuro = i % 2 === 1;
        return (
          <section
            key={b.id}
            id={b.id}
            aria-labelledby={`titulo-${b.id}`}
            className={`scroll-mt-32 py-20 lg:py-24 ${escuro ? "bg-charcoal" : "bg-linen"}`}
          >
            <Container className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className={`font-mono text-[13px] tracking-[0.12em] ${escuro ? "text-gold" : "text-bordeaux"}`}>
                  {b.codigo}{" // "}{b.subtitulo}
                </span>
                <h2
                  id={`titulo-${b.id}`}
                  className={`mt-4 font-serif text-3xl leading-tight md:text-[40px] ${escuro ? "text-parchment" : "text-charcoal"}`}
                >
                  {b.titulo}
                </h2>
                <p className={`mt-6 text-base leading-relaxed tracking-normal md:text-[17px] ${escuro ? "text-on-dark-body" : "text-ink"}`}>
                  {b.resumo}
                </p>

                <h3 className={`mt-8 font-serif text-lg ${escuro ? "text-gold" : "text-bordeaux"}`}>Quem costuma ter direito</h3>
                <p className={`mt-3 text-base leading-relaxed tracking-normal md:text-[17px] ${escuro ? "text-on-dark-body" : "text-ink"}`}>
                  {b.quemTemDireito}
                </p>

                <h3 className={`mt-8 font-serif text-lg ${escuro ? "text-gold" : "text-bordeaux"}`}>Erros comuns que levam à negativa</h3>
                <p className={`mt-3 text-base leading-relaxed tracking-normal md:text-[17px] ${escuro ? "text-on-dark-body" : "text-ink"}`}>
                  {b.errosComuns}
                </p>

                <div className="mt-10">
                  <AvaliarBeneficioBotao id={b.id} />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className={`rounded-[2px] p-8 ${escuro ? "border border-gold/26 bg-slate" : "border border-line bg-parchment"}`}>
                  <span className={`font-mono text-[12px] uppercase tracking-[0.16em] ${escuro ? "text-gold" : "text-bordeaux"}`}>
                    Checklist essencial
                  </span>
                  <ul className="mt-6 space-y-4">
                    {b.checklist.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check
                          className={`mt-1 h-5 w-5 shrink-0 ${escuro ? "text-gold" : "text-bordeaux"}`}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span className={`text-base leading-relaxed tracking-normal ${escuro ? "text-on-dark-body" : "text-ink"}`}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      {/* Atuação complementar */}
      <section className="bg-taupe py-20">
        <Container>
          <div className="flex items-center gap-3">
            <Scale className="h-6 w-6 text-bordeaux" strokeWidth={1.5} aria-hidden="true" />
            <Eyebrow>Atuação Complementar</Eyebrow>
          </div>
          <h2 className="mt-5 max-w-3xl font-serif text-2xl leading-snug text-charcoal md:text-[32px]">
            Apoio também em Direito do <Destaque>Consumidor</Destaque> e <Destaque>Trabalhista</Destaque>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed tracking-normal text-ink md:text-[17px]">
            Além do foco previdenciário, o escritório auxilia clientes em demandas relacionadas a essas áreas, que muitas
            vezes aparecem junto com questões do INSS.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {atuacaoComplementar.map((area) => (
              <div key={area.titulo} className="rounded-[2px] border border-line bg-linen p-8">
                <h3 className="font-serif text-xl text-charcoal">{area.titulo}</h3>
                <ul className="mt-5 space-y-3">
                  {area.itens.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-relaxed tracking-normal text-ink">
                      <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-bordeaux" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <AvaliarBeneficioBotao id="consumidor-trabalhista" variante="secundarioClaro">
              Falar sobre Consumidor / Trabalhista
            </AvaliarBeneficioBotao>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-charcoal py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow tom="escuro">Perguntas Frequentes</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-parchment md:text-[40px]">
              Dúvidas <Destaque tom="escuro">comuns</Destaque> sobre o INSS
            </h2>
            <p className="mt-5 text-base leading-relaxed tracking-normal text-on-dark-body">
              Respostas gerais e informativas. Cada caso precisa de análise individual dos documentos.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </Container>
      </section>
    </>
  );
}
