import { faq } from "@/lib/content/site";
import { SectionHeading } from "@/components/ui/Flor";

export default function Faq() {
  return (
    <section className="secao" id="faq">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <SectionHeading eyebrow="Perguntas frequentes" titulo="Antes da primeira visita" />
        </div>
        <div className="faq-lista">
          {faq.map((item) => (
            <article className="faq-item" key={item.pergunta}>
              <h3>{item.pergunta}</h3>
              <p>{item.resposta}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
