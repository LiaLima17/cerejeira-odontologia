import { clinica } from "@/lib/data/clinica";
import { IconeWhats } from "@/components/ui/Flor";

export default function Hero() {
  return (
    <section className="hero">
      <img className="marca-dagua marca-dagua-1" src="/icons/flor-cerejeira.png" alt="" aria-hidden="true" />
      <img className="marca-dagua marca-dagua-2" src="/icons/flor-cerejeira-clara.png" alt="" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">Odontologia humanizada em Itapeva</span>
          <h1>
            Seu sorriso cuidado com <em>calma</em>, técnica e acolhimento
          </h1>
          <p className="lead">
            Na Cerejeira, cada tratamento começa com escuta. Implantes, facetas,
            ortodontia, odontopediatria e muito mais, no Centro de Itapeva,
            com a {clinica.profissional} e equipe multidisciplinar.
          </p>
          <div className="hero-acoes">
            <a className="btn btn-whats" href={clinica.whatsappLink} target="_blank" rel="noreferrer">
              <IconeWhats /> Agendar pelo WhatsApp
            </a>
            <a className="btn btn-outline" href="/tratamentos">Ver tratamentos</a>
          </div>
          <div className="selos">
            <div>
              <strong><span className="estrelas">★★★★★</span> {clinica.nota}</strong>
              {clinica.avaliacoes} avaliações públicas
            </div>
            <div>
              <strong>Centro</strong>
              {clinica.endereco}
            </div>
            <div>
              <strong>Seg a sáb</strong>
              8h às 19h · sáb até 14h
            </div>
          </div>
        </div>
        <div className="hero-arte">
          <div className="arco">
            <img className="ramo-hero" src="/icons/ramo-cerejeira.png" alt="Ramo de flores de cerejeira" />
            <p className="arco-legenda">Espaço para foto oficial da clínica</p>
          </div>
          <div className="cartao-nota">
            <span className="estrelas">★★★★★</span>
            <strong> {clinica.nota}</strong>
            <span>{clinica.avaliacoes} avaliações de pacientes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
