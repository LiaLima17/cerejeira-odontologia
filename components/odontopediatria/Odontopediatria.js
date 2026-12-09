import { clinica } from "@/lib/data/clinica";
import { Flor, SectionHeading } from "@/components/ui/Flor";

export default function Odontopediatria() {
  return (
    <section className="secao" id="odontopediatria">
      <div className="container duas-colunas">
        <div className="painel-suave">
          <Flor tamanho={54} />
          <h3>Primeira visita sem trauma</h3>
          <p>
            Abordagem lúdica, linguagem simples e tempo para a criança conhecer
            o ambiente. Assim, ir ao dentista vira parte natural da rotina,
            e não um motivo de medo.
          </p>
          <p style={{ marginTop: 14, fontSize: ".9rem", fontStyle: "italic" }}>
            Espaço para foto oficial do atendimento infantil.
          </p>
        </div>
        <div>
          <SectionHeading
            eyebrow="Odontopediatria"
            titulo="Os pequenos também florescem aqui"
            subtitulo="Prevenção, acompanhamento do crescimento e tratamento quando necessário, com paciência e carinho em cada visita."
          />
          <a className="btn btn-primario" href={clinica.whatsappLink} target="_blank" rel="noreferrer" style={{ marginTop: 26 }}>
            Agendar para meu filho ou filha
          </a>
        </div>
      </div>
    </section>
  );
}
