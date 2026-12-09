import { clinica } from "@/lib/data/clinica";
import { Flor, SectionHeading } from "@/components/ui/Flor";

export default function Sobre() {
  return (
    <section className="secao fundo-branco" id="sobre">
      <div className="container duas-colunas">
        <div className="retrato-placeholder">
          <Flor tamanho={64} />
          <span>Foto oficial da {clinica.profissional}</span>
        </div>
        <div>
          <SectionHeading
            eyebrow="Sobre a clínica"
            titulo={`Conheça a ${clinica.profissional}`}
            subtitulo="À frente da Cerejeira Odontologia Humanizada, a Dra. Laleska reúne uma equipe multidisciplinar para cuidar do sorriso em todas as fases da vida, com técnica e acolhimento."
          />
          <p style={{ marginTop: 18 }}>
            No Instagram, acompanhe o dia a dia da clínica em{" "}
            <a href={clinica.instagramLink} target="_blank" rel="noreferrer" style={{ fontWeight: 700, color: "#A94F66" }}>
              {clinica.instagram}
            </a>{" "}
            e o perfil da doutora em {clinica.instagramDra}.
          </p>
          <p className="assinatura">{clinica.profissional}</p>
          <p style={{ fontSize: ".88rem", fontStyle: "italic", marginTop: 8 }}>
            Texto de apresentação da prévia, a validar com a clínica. CRO e especialidades oficiais entram aqui.
          </p>
        </div>
      </div>
    </section>
  );
}
