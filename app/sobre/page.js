import Sobre from "@/components/sobre/Sobre";
import Humanizado from "@/components/humanizado/Humanizado";
import Odontopediatria from "@/components/odontopediatria/Odontopediatria";

export const metadata = { title: "Sobre | Cerejeira Odontologia Humanizada" };

export default function SobrePage() {
  return (
    <>
      <section className="pagina-topo">
        <div className="container">
          <span className="eyebrow">Sobre</span>
          <h1>Uma clínica que floresce com você</h1>
          <p className="subtitulo">
            A Cerejeira nasceu para unir técnica e acolhimento no cuidado com o
            sorriso, no Centro de Itapeva.
          </p>
        </div>
      </section>
      <Sobre />
      <Humanizado />
      <Odontopediatria />
    </>
  );
}
