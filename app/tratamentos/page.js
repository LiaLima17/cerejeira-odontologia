import Tratamentos from "@/components/tratamentos/Tratamentos";
import Agendamento from "@/components/agendamento/Agendamento";

export const metadata = { title: "Tratamentos | Cerejeira Odontologia Humanizada" };

export default function TratamentosPage() {
  return (
    <>
      <section className="pagina-topo">
        <div className="container">
          <span className="eyebrow">Tratamentos</span>
          <h1>Um plano para cada sorriso</h1>
          <p className="subtitulo">
            Conheça as frentes de cuidado da Cerejeira. Valores e indicações são
            definidos após a avaliação, com explicação clara de cada etapa.
          </p>
        </div>
      </section>
      <Tratamentos detalhado />
      <Agendamento />
    </>
  );
}
