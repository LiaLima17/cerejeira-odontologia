import { clinica } from "@/lib/data/clinica";
import { avaliacoesExemplo } from "@/lib/content/site";
import { SectionHeading } from "@/components/ui/Flor";

export default function Avaliacoes() {
  return (
    <section className="secao" id="avaliacoes">
      <div className="container">
        <SectionHeading
          eyebrow="Avaliações"
          titulo={`${clinica.nota} de ${clinica.avaliacoes} avaliações públicas`}
          subtitulo="A reputação da Cerejeira já é forte nas fichas públicas. No site oficial, este espaço reúne os depoimentos reais de pacientes."
        />
        <div className="grade-avaliacoes">
          {avaliacoesExemplo.map((a, i) => (
            <article className="card-avaliacao" key={i}>
              <span className="estrelas">★★★★★</span>
              <p>“{a.texto}”</p>
              <footer>{a.autor}</footer>
            </article>
          ))}
        </div>
        <p className="nota-exemplo">
          Depoimentos de exemplo nesta prévia, para mostrar o formato. Os textos reais entram com autorização da clínica.
        </p>
      </div>
    </section>
  );
}
