import { tratamentos } from "@/lib/data/tratamentos";
import { clinica } from "@/lib/data/clinica";
import { SectionHeading } from "@/components/ui/Flor";

const icones = {
  raiz: "M12 3c3 0 5 2 5 5 0 4-2 5-2 8l-1 5h-2l-1-4-1 4H8l-1-5c0-3-2-4-2-8 0-3 2-5 5-5h2z",
  sorriso: "M4 9c2 5 5 8 8 8s6-3 8-8c-5 2-11 2-16 0z",
  brilho: "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z",
  alinhar: "M5 5v14M12 5v14M19 5v14M3 12h18",
  canal: "M12 3v10m0 0c0 4-3 4-3 8m3-8c0 4 3 4 3 8",
  coroa: "M4 18h16M5 18l-1-9 5 4 3-7 3 7 5-4-1 9",
  crianca: "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z",
};

export default function Tratamentos({ detalhado = false }) {
  return (
    <section className="secao fundo-branco" id="tratamentos">
      <div className="container">
        <SectionHeading
          eyebrow="Tratamentos"
          titulo="Cuidado completo para o seu sorriso"
          subtitulo="Da prevenção à reabilitação, um plano feito para o seu caso, explicado com clareza antes de começar."
        />
        <div className="grade-tratamentos">
          {tratamentos.map((t) => (
            <article className="card-tratamento" key={t.slug} id={t.slug}>
              <div className="icone-circulo">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icones[t.icone]} />
                </svg>
              </div>
              <h3>{t.nome}</h3>
              <p>{t.resumo}</p>
              {detalhado ? <p style={{ marginTop: 10 }}>{t.detalhe}</p> : null}
              <a href={clinica.whatsappLink} target="_blank" rel="noreferrer">
                Perguntar sobre {t.nome.toLowerCase()} →
              </a>
            </article>
          ))}
          <article className="card-tratamento" style={{ background: "#2B211F", borderColor: "#2B211F" }}>
            <h3 style={{ color: "#fff", marginTop: 0 }}>Não sabe por onde começar?</h3>
            <p style={{ color: "#F7E8DC" }}>
              Agende uma avaliação. A gente escuta, examina e monta o plano ideal para você.
            </p>
            <a href={clinica.whatsappLink} target="_blank" rel="noreferrer" style={{ color: "#EFA8BC" }}>
              Agendar avaliação →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
