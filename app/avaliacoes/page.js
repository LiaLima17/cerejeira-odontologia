import Avaliacoes from "@/components/avaliacoes/Avaliacoes";
import Faq from "@/components/faq/Faq";

export const metadata = { title: "Avaliações | Cerejeira Odontologia Humanizada" };

export default function AvaliacoesPage() {
  return (
    <>
      <section className="pagina-topo">
        <div className="container">
          <span className="eyebrow">Avaliações</span>
          <h1>Quem já sentou na cadeira, recomenda</h1>
        </div>
      </section>
      <Avaliacoes />
      <Faq />
    </>
  );
}
