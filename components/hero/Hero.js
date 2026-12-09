import { clinica } from "@/lib/data/clinica";
import { Flor, IconeWhats } from "@/components/ui/Flor";

function RamoCerejeira() {
  return (
    <svg viewBox="0 0 420 380" role="img" aria-label="Ilustração de ramo de flores de cerejeira">
      <path d="M40 380 C120 280 150 210 210 130 C250 78 310 40 390 18" fill="none" stroke="#2B211F" strokeWidth="7" strokeLinecap="round" />
      <path d="M150 222 C110 200 78 196 44 204" fill="none" stroke="#2B211F" strokeWidth="5" strokeLinecap="round" />
      <path d="M232 104 C268 118 300 118 334 104" fill="none" stroke="#2B211F" strokeWidth="5" strokeLinecap="round" />
      {[
        [392, 26, 30], [330, 52, 24], [268, 78, 28], [214, 126, 34], [164, 186, 26],
        [112, 252, 30], [66, 318, 24], [52, 202, 22], [338, 104, 20], [126, 210, 18],
        [296, 128, 16], [196, 160, 16],
      ].map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <path
              key={a}
              d={`M0 ${-r} c${r * 0.42} ${r * 0.5} ${r * 0.42} ${r * 0.95} 0 ${r * 1.25} c${-r * 0.42} ${-r * 0.3} ${-r * 0.42} ${-r * 0.75} 0 ${-r * 1.25}z`}
              fill={i % 2 ? "#EFA8BC" : "#F4C3D2"}
              stroke="#C96F84"
              strokeWidth="1.4"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r={r * 0.22} fill="#C96F84" />
        </g>
      ))}
      {[[90, 110], [150, 70], [350, 180], [250, 250], [70, 270]].map(([cx, cy], i) => (
        <path key={i} d={`M${cx} ${cy} c7 10 7 18 0 26 c-7-8-7-16 0-26z`} fill="#EFA8BC" opacity=".75" transform={`rotate(${i * 36} ${cx} ${cy})`} />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="petala" style={{ top: 40, left: "46%" }}><Flor tamanho={26} cor="#EFA8BC" /></div>
      <div className="petala" style={{ bottom: 60, left: 30 }}><Flor tamanho={20} cor="#EFA8BC" /></div>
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
            <RamoCerejeira />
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
