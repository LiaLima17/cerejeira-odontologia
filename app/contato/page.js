import Visite from "@/components/visite/Visite";
import Agendamento from "@/components/agendamento/Agendamento";

export const metadata = { title: "Contato | Cerejeira Odontologia Humanizada" };

export default function ContatoPage() {
  return (
    <>
      <section className="pagina-topo">
        <div className="container">
          <span className="eyebrow">Contato</span>
          <h1>Vamos conversar sobre o seu sorriso?</h1>
          <p className="subtitulo">
            Chame no WhatsApp, tire suas dúvidas e escolha o melhor horário.
          </p>
        </div>
      </section>
      <Visite />
      <Agendamento />
    </>
  );
}
