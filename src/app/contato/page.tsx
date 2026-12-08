import type { Metadata } from "next";
import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { ConfiguradorContato } from "@/components/ConfiguradorContato";
import { Container, Destaque, Eyebrow, InnerHero, estilosBotao } from "@/components/ui";
import { escritorio, imagens, whatsappLink } from "@/data/escritorio";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Frank Robson Advocacia pelo WhatsApp (86) 99990-2860 ou visite o escritório na Av. Jaime Rios, 297 — Parque Piauí, Timon - MA. Segunda a sábado, das 08h00 às 18h00.",
};

const rotulo = "font-mono text-[12px] uppercase tracking-[0.14em] text-muted";

export default function Contato() {
  return (
    <>
      <InnerHero trilha="Contato" apoio={`WhatsApp ${escritorio.contato.telefoneFormatado} • ${escritorio.horario.resumido}`}>
        Fale com a <Destaque tom="escuro">Frank Robson Advocacia</Destaque>
      </InnerHero>

      <section className="bg-parchment py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Pré-atendimento pelo WhatsApp</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-charcoal md:text-[36px]">
              Conte o que você precisa e <Destaque>fale direto</Destaque> com o escritório
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed tracking-normal text-ink md:text-[17px]">
              Preencha os campos abaixo. Montamos uma mensagem organizada para o WhatsApp, assim o atendimento já começa
              entendendo a sua situação.
            </p>
            <div className="mt-10">
              <ConfiguradorContato />
            </div>
          </div>

          <aside className="lg:col-span-5" aria-label="Dados do escritório">
            <div className="rounded-[2px] border border-line bg-linen p-8 lg:sticky lg:top-40">
              <div className="flex items-center gap-5 border-b border-line pb-6">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-gold/50">
                  <Image src={imagens.sentado.src} alt={imagens.sentado.alt} fill sizes="80px" className="object-cover object-top" />
                </div>
                <div>
                  <span className="block font-serif text-xl text-charcoal">{escritorio.nomeProfissional}</span>
                  <span className="mt-1 block font-mono text-[13px] tracking-[0.08em] text-bordeaux">{escritorio.oab}</span>
                </div>
              </div>

              <dl className="mt-6 space-y-6">
                <div>
                  <dt className={`${rotulo} flex items-center gap-2`}>
                    <MapPin className="h-4 w-4 text-bordeaux" strokeWidth={1.5} aria-hidden="true" />
                    Endereço
                  </dt>
                  <dd className="mt-2 text-base leading-relaxed text-charcoal">{escritorio.endereco.completo}</dd>
                  <dd className="mt-4">
                    <a
                      href={escritorio.endereco.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${estilosBotao.secundarioClaro} px-5 py-3 text-[13px]`}
                    >
                      Abrir no Google Maps
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={`${rotulo} flex items-center gap-2`}>
                    <Phone className="h-4 w-4 text-bordeaux" strokeWidth={1.5} aria-hidden="true" />
                    WhatsApp direto
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={whatsappLink("Olá, Dr. Frank Robson! Gostaria de orientação sobre um benefício do INSS.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-lg text-charcoal hover:text-bordeaux"
                    >
                      {escritorio.contato.telefoneFormatado}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={`${rotulo} flex items-center gap-2`}>
                    <Clock className="h-4 w-4 text-bordeaux" strokeWidth={1.5} aria-hidden="true" />
                    Horário
                  </dt>
                  <dd className="mt-2 text-base text-charcoal">{escritorio.horario.completo}</dd>
                </div>
                <div>
                  <dt className={rotulo}>Redes oficiais</dt>
                  <dd className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-base">
                    <a href={escritorio.redes.instagram} target="_blank" rel="noopener noreferrer" className="text-bordeaux underline-offset-4 hover:underline">
                      Instagram {escritorio.redes.instagramHandle}
                    </a>
                    <a href={escritorio.redes.threads} target="_blank" rel="noopener noreferrer" className="text-bordeaux underline-offset-4 hover:underline">
                      Threads
                    </a>
                    <a href={escritorio.redes.linkedin} target="_blank" rel="noopener noreferrer" className="text-bordeaux underline-offset-4 hover:underline">
                      LinkedIn
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
