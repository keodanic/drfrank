import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Baby, BookOpen, BriefcaseMedical, FileCheck2, HeartHandshake, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { TriagemRapida } from "@/components/TriagemRapida";
import { BotaoLink, Container, Destaque, Eyebrow, Fio, estilosBotao } from "@/components/ui";
import { beneficios, escritorio, imagens, whatsappLink } from "@/data/escritorio";

const icones: Record<string, LucideIcon> = {
  "bpc-loas": HeartHandshake,
  "salario-maternidade": Baby,
  aposentadoria: FileCheck2,
  "auxilio-doenca": BriefcaseMedical,
  "auxilio-acidente": ShieldCheck,
  "pensao-por-morte": BookOpen,
};

const autoridade = [
  { titulo: "OAB/MA 22.988", texto: "Inscrição regular • TRF-1 e TJ-MA" },
  { titulo: "Comissão OAB", texto: "Secretário-Geral de Prerrogativas — Timon" },
  { titulo: "Professor", texto: "Docência e didática em Previdenciário" },
  { titulo: "Seg a Sáb", texto: "Presencial em Timon - MA & online no MA/PI" },
];

export default function Inicio() {
  return (
    <>
      {/* Hero */}
      <section className="bg-parchment">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <Eyebrow>Direito Previdenciário • Maranhão e Piauí</Eyebrow>
            <h1 className="mt-6 font-serif text-3xl leading-[1.14] text-charcoal sm:text-4xl lg:text-[48px]">
              Orientação clara e firme para garantir o seu <Destaque>benefício no INSS</Destaque>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed tracking-normal text-ink md:text-[17px]">
              Atuação dedicada em{" "}
              <strong className="font-semibold text-charcoal">
                BPC/LOAS, Salário-Maternidade, Aposentadoria urbana e rural, Auxílio-Doença, Auxílio-Acidente e Pensão
                por Morte
              </strong>
              , explicando cada etapa do seu direito sem juridiquês.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink("Olá, Dr. Frank Robson! Gostaria de analisar meu benefício do INSS.")}
                target="_blank"
                rel="noopener noreferrer"
                className={estilosBotao.primario}
              >
                Analisar meu benefício no WhatsApp
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <Link href="/beneficios" scroll={false} className={estilosBotao.secundarioClaro}>
                Ver benefícios do INSS
              </Link>
            </div>
            <p className="mt-8 max-w-xl border-t border-line pt-5 text-base leading-relaxed tracking-normal text-muted">
              {escritorio.oab} • Secretário-Geral da Comissão de Assistência e Prerrogativas da OAB Timon • Professor em
              Direito Previdenciário
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="border border-gold/50 bg-taupe p-2">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={imagens.hero.src}
                    alt={imagens.hero.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 left-0 border-l-2 border-gold bg-charcoal px-5 py-3.5 text-parchment sm:-left-6">
                <span className="block font-serif text-lg">{escritorio.nomeProfissional}</span>
                <span className="mt-1 block font-mono text-[12px] tracking-[0.08em] text-on-dark-muted">
                  {escritorio.oab} • Especialista em INSS
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Faixa de Autoridade */}
      <section aria-label="Credenciais" className="bg-charcoal">
        <Container>
          <ul className="grid divide-y divide-parchment/12 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {autoridade.map((item) => (
              <li key={item.titulo} className="px-0 py-8 lg:px-8 lg:first:pl-0">
                <span className="block font-serif text-xl text-parchment">{item.titulo}</span>
                <span className="mt-2 block font-mono text-[12px] uppercase tracking-[0.12em] text-gold">{item.texto}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Grid dos 6 Benefícios */}
      <section className="bg-parchment py-20 lg:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Fio className="mx-auto" />
            <Eyebrow className="mt-6">Direito Previdenciário</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-charcoal md:text-[40px]">
              Benefícios do INSS que <Destaque>defendemos</Destaque> para você e sua família
            </h2>
          </div>

          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {beneficios.map((b, i) => {
              const Icone = icones[b.id];
              const escuro = i === 0;
              const estilo = escuro
                ? "bg-charcoal border border-gold/30"
                : i === 1
                  ? "bg-linen border border-line border-t-2 border-t-bordeaux"
                  : "bg-linen border border-line";
              return (
                <li key={b.id} className={`flex flex-col rounded-[2px] p-8 ${estilo}`}>
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-[13px] tracking-[0.12em] ${escuro ? "text-gold" : "text-bordeaux"}`}>
                      {b.codigo}{" //"}
                    </span>
                    <Icone className={`h-6 w-6 ${escuro ? "text-gold" : "text-bordeaux"}`} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className={`mt-6 font-serif text-xl ${escuro ? "text-parchment" : "text-charcoal"}`}>{b.titulo}</h3>
                  <span className={`mt-1 block font-mono text-[12px] uppercase tracking-[0.12em] ${escuro ? "text-on-dark-muted" : "text-muted"}`}>
                    {b.subtitulo}
                  </span>
                  <p className={`mt-4 flex-1 text-base leading-relaxed tracking-normal ${escuro ? "text-on-dark-body" : "text-ink"}`}>
                    {b.resumo}
                  </p>
                  <Link
                    href={`/beneficios#${b.id}`}
                    scroll={false}
                    className={`mt-7 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] ${
                      escuro ? "text-gold hover:text-gold-light" : "text-bordeaux hover:text-bordeaux-deep"
                    }`}
                  >
                    Entender este direito
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Sobre o Dr. Frank */}
      <section className="bg-charcoal py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md border border-gold/40 bg-slate p-2 lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={imagens.sobreHome.src}
                  alt={imagens.sobreHome.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow tom="escuro">Advogado, Professor e Compromisso Humano</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-parchment md:text-[40px]">
              Técnica previdenciária explicada com <Destaque tom="escuro">clareza e respeito</Destaque>
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed tracking-normal text-on-dark-body md:text-[17px]">
              <p>
                O Dr. Frank Robson une o rigor da advocacia previdenciária, com atuação no TRF-1 e no TJ-MA, à didática
                de quem é professor universitário. Cada caso é analisado com cuidado: documentos, CNIS, laudos e provas
                rurais são revisados antes de qualquer pedido.
              </p>
              <p>
                Cristão e pai, ele conhece de perto a realidade das famílias de Timon, do Maranhão e do Piauí — e sabe
                que, por trás de cada processo no INSS, há alguém que precisa de segurança para seguir em frente.
              </p>
            </div>
            <blockquote className="mt-9 border-l-2 border-gold pl-6">
              <p className="font-serif text-xl italic leading-relaxed text-parchment md:text-2xl">
                “Quando o segurado entende o seu direito com clareza, o medo da burocracia dá lugar à segurança.”
              </p>
              <footer className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em] text-on-dark-muted">
                Dr. Frank Robson
              </footer>
            </blockquote>
            <BotaoLink href="/sobre" variante="secundarioEscuro" className="mt-10">
              Conhecer trajetória completa
            </BotaoLink>
          </div>
        </Container>
      </section>

      {/* Faixa Institucional OAB */}
      <section className="bg-taupe py-20">
        <Container className="flex flex-col items-center gap-10 md:flex-row md:gap-14">
          <figure className="w-full max-w-[280px] shrink-0 border border-gold/50 bg-linen p-2">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src={imagens.jornada.src} alt={imagens.jornada.alt} fill sizes="280px" className="object-cover object-top" />
            </div>
            <figcaption className="px-1 pb-1 pt-3 font-mono text-[12px] uppercase tracking-[0.1em] text-muted">
              Jornada Previdenciária 2026 — OAB/MA
            </figcaption>
          </figure>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <Award className="h-6 w-6 text-bordeaux" strokeWidth={1.5} aria-hidden="true" />
              <Eyebrow>Atuação Institucional • OAB Subseção Timon</Eyebrow>
            </div>
            <h2 className="mt-5 font-serif text-2xl leading-snug text-charcoal md:text-[32px]">
              Presença ativa na <Destaque>advocacia de Timon</Destaque>, além das telas
            </h2>
            <p className="mt-6 text-base leading-relaxed tracking-normal text-ink md:text-[17px]">
              Desde dezembro de 2025, o Dr. Frank Robson é <strong className="font-semibold text-charcoal">Secretário-Geral
              da Comissão de Assistência e Prerrogativas da OAB Subseção Timon</strong>. Em 2026, participou da{" "}
              <strong className="font-semibold text-charcoal">Jornada Previdenciária</strong> promovida pela subseção,
              contribuindo para o debate técnico sobre os direitos dos segurados.
            </p>
            <BotaoLink href="/sobre" variante="secundarioClaro" className="mt-8">
              Ver galeria institucional
            </BotaoLink>
          </div>
        </Container>
      </section>

      {/* Triagem Rápida */}
      <section className="bg-charcoal py-20 lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow tom="escuro">Triagem Rápida</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-parchment md:text-[40px]">
              Qual benefício você precisa <Destaque tom="escuro">avaliar hoje?</Destaque>
            </h2>
            <p className="mt-5 text-base leading-relaxed tracking-normal text-on-dark-body md:text-[17px]">
              Escolha a opção mais próxima da sua situação. Você será levado ao formulário de contato com o assunto já
              selecionado, pronto para enviar pelo WhatsApp {escritorio.contato.telefoneFormatado}.
            </p>
          </div>
          <div className="mt-12">
            <TriagemRapida />
          </div>
        </Container>
      </section>
    </>
  );
}
