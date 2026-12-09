import { passosAgendamento } from "@/lib/content/site";
import { clinica } from "@/lib/data/clinica";
import { IconeWhats, SectionHeading } from "@/components/ui/Flor";

export default function Agendamento() {
  return (
    <section className="secao fundo-branco" id="agendamento">
      <div className="container">
        <SectionHeading
          eyebrow="Como funciona"
          titulo="Agendar é simples, do primeiro oi ao plano do sorriso"
        />
        <div className="passos">
          {passosAgendamento.map((p, i) => (
            <article className="passo" key={p.titulo}>
              <div className="passo-num">{String(i + 1).padStart(2, "0")}</div>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <a className="btn btn-whats" href={clinica.whatsappLink} target="_blank" rel="noreferrer">
            <IconeWhats /> Começar pelo WhatsApp · {clinica.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
