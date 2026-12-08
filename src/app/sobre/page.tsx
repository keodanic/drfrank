import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, HeartHandshake, Scale } from "lucide-react";
import { BotaoLink, Container, Destaque, Eyebrow, Fio, InnerHero } from "@/components/ui";
import { escritorio, imagens } from "@/data/escritorio";

export const metadata: Metadata = {
  title: "Sobre o Dr. Frank Robson",
  description:
    "Conheça o Dr. Frank Robson (OAB/MA 22.988): advogado previdenciário, professor universitário e Secretário-Geral da Comissão de Assistência e Prerrogativas da OAB Subseção Timon.",
};

const pilares = [
  {
    icone: BookOpen,
    titulo: "Didática sem Juridiquês",
    texto:
      "Cada etapa é explicada com a clareza de uma aula: o que o INSS pede, por que pede e o que pode ser feito. Você entende o seu processo do começo ao fim.",
  },
  {
    icone: Scale,
    titulo: "Análise Previdenciária Rigorosa",
    texto:
      "CNIS, laudos, provas rurais e cartas de indeferimento são revisados com método, antes de qualquer pedido, para identificar o caminho mais adequado ao seu caso.",
  },
  {
    icone: HeartHandshake,
    titulo: "Acolhimento e Transparência",
    texto:
      "Atendimento respeitoso, com informações honestas sobre possibilidades, prazos e riscos. Sem promessas de resultado — com compromisso de trabalho cuidadoso.",
  },
];

export default function Sobre() {
  return (
    <>
      <InnerHero trilha="Sobre" apoio={`${escritorio.oab} • Advogado Previdenciário e Professor`}>
        Dr. Frank <Destaque tom="escuro">Robson</Destaque>
      </InnerHero>

      {/* Biografia */}
      <section className="bg-parchment py-20 lg:py-28">
        <Container className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md border border-gold/45 bg-linen p-2 lg:sticky lg:top-40 lg:max-w-none">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={imagens.sentado.src}
                  alt={imagens.sentado.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>História e Propósito</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal md:text-[40px]">
              Um advogado que <Destaque>ensina</Destaque> enquanto defende
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed tracking-normal text-ink md:text-[17px]">
              <p>
                O Dr. Frank Robson ({escritorio.nomeCompleto}) dedica a sua advocacia a quem mais precisa de orientação
                diante do INSS: trabalhadores urbanos, agricultores e pescadores, pessoas idosas, pessoas com
                deficiência e mães que aguardam o salário-maternidade. Atende presencialmente em Timon - MA e, de forma
                online, famílias de todo o Maranhão e do Piauí.
              </p>
              <p>
                Antes de chegar à advocacia, construiu uma trajetória na educação. É licenciado em Física pelo Instituto
                Federal do Piauí (IFPI) — formação que lhe deu uma base analítica rigorosa — e hoje é{" "}
                <strong className="font-semibold text-charcoal">professor universitário</strong> e especialista em
                Educação a Distância e Docência no Ensino Superior em{" "}
                <strong className="font-semibold text-charcoal">Direito Previdenciário</strong>.
              </p>
              <p>
                Essa vivência em sala de aula aparece em cada atendimento: termos técnicos são traduzidos, documentos
                são explicados um a um e o cliente sai sabendo exatamente em que ponto está o seu pedido. Sua atuação
                processual inclui demandas previdenciárias e assistenciais no TRF-1 e no TJ-MA.
              </p>
              <p>
                Na vida institucional, desde dezembro de 2025 exerce a função de{" "}
                <strong className="font-semibold text-charcoal">
                  Secretário-Geral da Comissão de Assistência e Prerrogativas da OAB Subseção Timon
                </strong>
                , e participa de eventos técnicos da área, como a Jornada Previdenciária 2026 e entrevistas educativas
                no Podcast Recorte Jurídico.
              </p>
              <p>
                Cristão e pai, acredita que o trabalho do advogado previdenciário é, antes de tudo, devolver tranquilidade
                a quem enfrenta a burocracia em um momento delicado da vida.
              </p>
            </div>
            <BotaoLink href="/contato" className="mt-10">
              Falar com o Dr. Frank
            </BotaoLink>
          </div>
        </Container>
      </section>

      {/* 3 Pilares */}
      <section className="bg-charcoal py-20 lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow tom="escuro">Como o escritório trabalha</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-parchment md:text-[40px]">
              Os três pilares da <Destaque tom="escuro">Frank Robson Advocacia</Destaque>
            </h2>
          </div>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {pilares.map(({ icone: Icone, titulo, texto }) => (
              <li key={titulo} className="rounded-[2px] border border-gold/26 border-t-2 border-t-gold bg-slate p-8">
                <Icone className="h-7 w-7 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-6 font-serif text-xl text-parchment">{titulo}</h3>
                <p className="mt-4 text-base leading-relaxed tracking-normal text-on-dark-body">{texto}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Galeria Institucional */}
      <section className="bg-parchment py-20 lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <Fio />
            <Eyebrow className="mt-6">Atuação Institucional & Eventos OAB</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-charcoal md:text-[40px]">
              Compromisso com a <Destaque>advocacia</Destaque> e com os segurados
            </h2>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <figure className="lg:col-span-7">
              <div className="border border-line bg-linen p-2">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={imagens.comissao.src}
                    alt={imagens.comissao.alt}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-4 text-base leading-relaxed tracking-normal text-ink">
                <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-bordeaux">Dez/2025 — </span>
                Diretoria da Comissão de Assistência e Prerrogativas — OAB Subseção Timon
              </figcaption>
            </figure>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
              <figure className="w-full max-w-[360px]">
                <div className="border border-line bg-linen p-2">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={imagens.posse.src}
                      alt={imagens.posse.alt}
                      fill
                      sizes="(min-width: 640px) 360px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <figcaption className="mt-4 text-base leading-relaxed tracking-normal text-ink">
                  Posse como Secretário-Geral da Comissão de Prerrogativas (Dez/2025)
                </figcaption>
              </figure>
              <figure className="w-full max-w-[360px]">
                <div className="border border-line bg-linen p-2">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={imagens.jornada.src}
                      alt={imagens.jornada.alt}
                      fill
                      sizes="(min-width: 640px) 360px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <figcaption className="mt-4 text-base leading-relaxed tracking-normal text-ink">
                  Participação na Jornada Previdenciária 2026 — OAB/MA
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Conteúdo educativo — card compacto para preservar a resolução da imagem */}
          <div className="mt-16 flex flex-col gap-8 border-t border-line pt-14 sm:flex-row sm:items-center">
            <figure className="w-full max-w-[240px] shrink-0">
              <div className="border border-line bg-linen p-2">
                <div className="relative aspect-[9/16] overflow-hidden">
                  <Image src={imagens.entrevista.src} alt={imagens.entrevista.alt} fill sizes="240px" className="object-cover" />
                </div>
              </div>
            </figure>
            <div className="max-w-xl">
              <Eyebrow>Conteúdo Educativo & Imprensa</Eyebrow>
              <h3 className="mt-4 font-serif text-2xl text-charcoal">Podcast Recorte Jurídico</h3>
              <p className="mt-4 text-base leading-relaxed tracking-normal text-ink md:text-[17px]">
                Em outubro de 2025, o Dr. Frank Robson participou de uma entrevista educativa ao Podcast Recorte
                Jurídico, compartilhando orientações sobre direitos previdenciários em linguagem acessível.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
