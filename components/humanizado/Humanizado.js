import { Flor } from "@/components/ui/Flor";

const cuidados = [
  ["Escuta antes de tudo", "Você conta sua história, seus medos e o que espera do tratamento."],
  ["Tudo explicado, sem pressa", "Cada etapa é apresentada com clareza, para você decidir com segurança."],
  ["Seu ritmo respeitado", "Pausas quando precisar e cuidado com a dor em todos os procedimentos."],
  ["Sem julgamentos", "Não importa há quanto tempo você não vai ao dentista. O importante é começar."],
];

export default function Humanizado() {
  return (
    <section className="secao humanizado" id="humanizado">
      <div className="petala" style={{ top: 36, right: 60 }}><Flor tamanho={44} cor="#C96F84" centro="#2B211F" /></div>
      <div className="petala" style={{ bottom: 44, left: 40 }}><Flor tamanho={28} cor="#EFA8BC" centro="#2B211F" /></div>
      <div className="container humanizado-grid">
        <div>
          <span className="eyebrow">Atendimento humanizado</span>
          <h2 className="titulo-secao">Tem medo de dentista? Aqui, você é acolhida</h2>
          <p>
            Muita gente adia o cuidado com o sorriso por medo ou por experiências
            ruins. Na Cerejeira, o atendimento foi pensado para quebrar esse ciclo.
          </p>
          <ul className="lista-cuidado">
            {cuidados.map(([titulo, texto]) => (
              <li key={titulo}>
                <span className="flor-mini"><Flor tamanho={22} cor="#EFA8BC" centro="#2B211F" /></span>
                <span><strong>{titulo}.</strong> {texto}</span>
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="citacao">
          “Cuidar do sorriso é também cuidar da confiança de quem senta na cadeira.”
          <small>Conceito da prévia · frase a validar com a clínica</small>
        </blockquote>
      </div>
    </section>
  );
}
