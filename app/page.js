import Hero from "@/components/hero/Hero";
import Tratamentos from "@/components/tratamentos/Tratamentos";
import Humanizado from "@/components/humanizado/Humanizado";
import Odontopediatria from "@/components/odontopediatria/Odontopediatria";
import Sobre from "@/components/sobre/Sobre";
import Avaliacoes from "@/components/avaliacoes/Avaliacoes";
import Agendamento from "@/components/agendamento/Agendamento";
import Faq from "@/components/faq/Faq";
import Visite from "@/components/visite/Visite";

export default function Home() {
  return (
    <>
      <Hero />
      <Tratamentos />
      <Humanizado />
      <Odontopediatria />
      <Sobre />
      <Avaliacoes />
      <Agendamento />
      <Faq />
      <Visite />
    </>
  );
}
