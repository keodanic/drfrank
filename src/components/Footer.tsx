import Link from "next/link";
import { MonogramFR } from "@/components/MonogramFR";
import { beneficios, escritorio, navegacao } from "@/data/escritorio";

const tituloColuna = "font-mono text-[11px] uppercase tracking-[0.16em] text-gold";

export function Footer() {
  return (
    <footer className="bg-footer text-on-dark-body">
      <div className="mx-auto grid max-w-7xl gap-12 border-t border-parchment/10 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <MonogramFR />
            <span className="font-serif text-lg text-parchment">{escritorio.nomeEscritorio}</span>
          </div>
          <p className="mt-5 text-base leading-relaxed tracking-normal">
            Advocacia previdenciária com orientação clara sobre benefícios do INSS, em Timon - MA e online para o
            Maranhão e o Piauí.
          </p>
          <p className="mt-4 font-mono text-[13px] text-on-dark-muted">
            Dr. {escritorio.nomeCompleto} — {escritorio.oab}
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className={tituloColuna}>Navegação</h2>
          <ul className="mt-5 space-y-3">
            {navegacao.map((item) => (
              <li key={item.href} className="text-base tracking-normal">
                <Link href={item.href} scroll={false} className="hover:text-gold-light">
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={tituloColuna}>Benefícios (INSS)</h2>
          <ul className="mt-5 space-y-3">
            {beneficios.map((b) => (
              <li key={b.id} className="text-base tracking-normal">
                <Link href={`/beneficios#${b.id}`} scroll={false} className="hover:text-gold-light">
                  {b.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={tituloColuna}>Escritório & Contato</h2>
          <ul className="mt-5 space-y-3">
            <li className="text-base leading-relaxed tracking-normal">{escritorio.endereco.curto}</li>
            <li className="text-base tracking-normal">
              <a href={escritorio.contato.telefoneHref} className="font-mono hover:text-gold-light">
                {escritorio.contato.telefoneFormatado}
              </a>
            </li>
            <li className="font-mono text-base tracking-normal">{escritorio.horario.compacto}</li>
            <li className="text-base tracking-normal">
              <a
                href={escritorio.redes.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light"
              >
                {escritorio.redes.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-parchment/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-on-dark-muted md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-base tracking-normal">
            © {escritorio.nomeEscritorio} • {escritorio.oab}
          </p>
          <p className="text-base tracking-normal">{escritorio.notaEtica}</p>
        </div>
      </div>
    </footer>
  );
}
