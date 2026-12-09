import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import { clinica } from "@/lib/data/clinica";
import { IconeWhats } from "@/components/ui/Flor";

export const metadata = {
  title: "Cerejeira Odontologia Humanizada | Dentista em Itapeva/SP",
  description:
    "Odontologia humanizada em Itapeva/SP: implantes, facetas em resina, clareamento, ortodontia e Invisalign, endodontia, prótese e odontopediatria. Agende pelo WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          className="whats-flutuante"
          href={clinica.whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Agendar pelo WhatsApp"
        >
          <IconeWhats tamanho={30} />
        </a>
      </body>
    </html>
  );
}
