import { clinica } from "@/lib/data/clinica";
import { Flor, IconeWhats, SectionHeading } from "@/components/ui/Flor";

export default function Visite({ comCta = true }) {
  return (
    <section className="secao" id="visite" style={{ paddingTop: 20 }}>
      <div className="container">
        <SectionHeading
          eyebrow="Visite a clínica"
          titulo="No Centro de Itapeva, fácil de chegar"
        />
        <div className="visite-grid">
          <article className="card-info">
            <h3>Endereço e contato</h3>
            <ul>
              <li><span>Endereço</span><strong>{clinica.endereco}</strong></li>
              <li><span>Cidade</span><strong>{clinica.cidade} · {clinica.cep}</strong></li>
              <li><span>WhatsApp</span><strong>{clinica.whatsapp}</strong></li>
              <li><span>Instagram</span><strong>{clinica.instagram}</strong></li>
            </ul>
            <a className="btn btn-outline" href={clinica.rotaLink} target="_blank" rel="noreferrer" style={{ marginTop: 22 }}>
              Traçar rota no mapa
            </a>
          </article>
          <article className="card-info">
            <h3>Horários de atendimento</h3>
            <ul>
              {clinica.horarios.map((h) => (
                <li key={h.dias}><span>{h.dias}</span><strong>{h.hora}</strong></li>
              ))}
              <li><span>Domingo</span><strong>Fechado</strong></li>
            </ul>
            <p style={{ marginTop: 18, fontSize: ".92rem" }}>
              Horários públicos observados na prévia. Confirme pelo WhatsApp antes de vir.
            </p>
          </article>
        </div>
        {comCta ? (
          <div className="cta-final" style={{ marginTop: 56 }}>
            <div className="petala" style={{ top: 24, left: 36 }}><Flor tamanho={40} cor="#EFA8BC" centro="#C96F84" /></div>
            <div className="petala" style={{ bottom: 24, right: 36 }}><Flor tamanho={30} cor="#F4C3D2" centro="#C96F84" /></div>
            <h2>Pronta para sorrir sem medo?</h2>
            <p>
              Chame a Cerejeira no WhatsApp, tire suas dúvidas e agende sua
              avaliação no melhor horário para você.
            </p>
            <a className="btn btn-whats" href={clinica.whatsappLink} target="_blank" rel="noreferrer">
              <IconeWhats /> Agendar avaliação · {clinica.whatsapp}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
