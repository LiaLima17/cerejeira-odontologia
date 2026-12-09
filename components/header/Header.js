import Link from "next/link";
import { clinica } from "@/lib/data/clinica";
import { IconeWhats } from "@/components/ui/Flor";

export default function Header() {
  return (
    <>
      <div className="faixa-previa">
        <strong>Prévia</strong>
        Conceito de site criado para apresentação. Informações oficiais a confirmar com a clínica.
      </div>
      <header className="header">
        <div className="header-inner">
          <Link href="/" className="logo" aria-label="Cerejeira Odontologia Humanizada">
            <span className="logo-icone"><img src="/icons/flor-cerejeira.png" alt="" width="44" height="44" /></span>
            <span>
              <span className="logo-nome">Cerejeira</span>
              <span className="logo-sub" style={{ display: "block" }}>
                Odontologia Humanizada
              </span>
            </span>
          </Link>
          <nav className="menu" aria-label="Menu principal">
            <Link href="/tratamentos">Tratamentos</Link>
            <Link href="/#humanizado">Atendimento humanizado</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/avaliacoes">Avaliações</Link>
            <Link href="/contato">Contato</Link>
          </nav>
          <a className="btn btn-whats" href={clinica.whatsappLink} target="_blank" rel="noreferrer">
            <IconeWhats tamanho={18} /> Agendar avaliação
          </a>
        </div>
      </header>
    </>
  );
}
