import Link from "next/link";
import { clinica } from "@/lib/data/clinica";
import { tratamentos } from "@/lib/data/tratamentos";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ marginBottom: 16 }}>
              <span className="logo-icone logo-icone-footer"><img src="/icons/flor-cerejeira-clara.png" alt="" width="46" height="46" /></span>
              <span>
                <span className="logo-nome" style={{ color: "#fff" }}>Cerejeira</span>
                <span className="logo-sub" style={{ display: "block", color: "#EFA8BC" }}>
                  Odontologia Humanizada
                </span>
              </span>
            </div>
            <p style={{ fontSize: ".95rem", maxWidth: 340 }}>
              {clinica.endereco}, {clinica.cidade} · {clinica.cep}
              <br />
              WhatsApp {clinica.whatsapp}
              <br />
              <a href={clinica.instagramLink} target="_blank" rel="noreferrer">{clinica.instagram}</a>
            </p>
          </div>
          <div>
            <h3>Tratamentos</h3>
            <ul>
              {tratamentos.map((t) => (
                <li key={t.slug}><Link href={`/tratamentos#${t.slug}`}>{t.nome}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Navegue</h3>
            <ul>
              <li><Link href="/tratamentos">Tratamentos</Link></li>
              <li><Link href="/#humanizado">Atendimento humanizado</Link></li>
              <li><Link href="/sobre">Sobre a clínica</Link></li>
              <li><Link href="/avaliacoes">Avaliações</Link></li>
              <li><Link href="/contato">Contato e horários</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} {clinica.nome}. Prévia/conceito para apresentação.</span>
          <span>Responsável técnica: {clinica.profissional} · CRO a confirmar</span>
        </div>
      </div>
    </footer>
  );
}
