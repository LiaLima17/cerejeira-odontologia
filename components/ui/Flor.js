export function Flor({ tamanho = 34, cor = "#C96F84", centro = "#F7E8DC" }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 100 100" aria-hidden="true">
      <g fill={cor}>
        <path d="M50 6c9 14 9 28 0 42-9-14-9-28 0-42z" />
        <path d="M88 36c-14 9-28 9-42 0 14-9 28-9 42 0z" />
        <path d="M74 82c-16-4-26-14-30-30 16 4 26 14 30 30z" />
        <path d="M26 82c4-16 14-26 30-30-4 16-14 26-30 30z" />
        <path d="M12 36c14-9 28-9 42 0-14 9-28 9-42 0z" />
      </g>
      <circle cx="50" cy="50" r="8" fill={centro} />
    </svg>
  );
}

export function IconeWhats({ tamanho = 20 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z" />
    </svg>
  );
}

export function SectionHeading({ eyebrow, titulo, subtitulo }) {
  return (
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="titulo-secao">{titulo}</h2>
      {subtitulo ? <p className="subtitulo">{subtitulo}</p> : null}
    </div>
  );
}
