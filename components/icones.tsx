import type { SVGProps } from "react";

// Desenhados nas medidas do template: 1 unidade do viewBox = 1px da arte de 1024px.
const D = {
  busca: [19, 19, "M8 .7a7.3 7.3 0 1 0 0 14.6A7.3 7.3 0 0 0 8 .7ZM13.3 13.3l5 5"],
  conta: [17, 19, "M8.5.7a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8ZM.8 18.5c0-4.4 3.2-6.6 7.7-6.6s7.7 2.2 7.7 6.6"],
  carrinho: [21, 20, "M.6 1h2.9l2.8 12.4h11.4l2.6-9.2H4.3M7.4 16.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM16 16.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"],
  agenda: [21, 21, "M3.4 3h14.2a2.7 2.7 0 0 1 2.7 2.7v11.9a2.7 2.7 0 0 1-2.7 2.7H3.4a2.7 2.7 0 0 1-2.7-2.7V5.7A2.7 2.7 0 0 1 3.4 3ZM.7 7.7h19.6M5.8.6v4M15.2.6v4M4.8 12h.1M8.3 12h.1M11.8 12h4.2M4.8 16h3.5M11.7 16h.1M15.4 16h.1"],
  escudo: [23, 26, "M11.5.9C8.5 3 5 4 .9 4.2v8.3c0 6.3 4.3 10.3 10.6 12.7 6.3-2.4 10.6-6.4 10.6-12.7V4.2C18 4 14.5 3 11.5.9ZM7.2 13.3l3 2.9 5.6-6"],
  cadeado: [22, 27, "M2.7 10.9h16.6a2 2 0 0 1 2 2v11.4a2 2 0 0 1-2 2H2.7a2 2 0 0 1-2-2V12.9a2 2 0 0 1 2-2ZM4.9 10.9V6.8a6.1 6.1 0 0 1 12.2 0v4.1M11 16.3v4.6M8.7 18.6h4.6"],
  diamante: [27, 24, "M6 .8h15l5.2 7.4L13.5 23.2.8 8.2zM.8 8.2h25.4M6 .8l3.2 7.4 4.3 15L17.8 8.2 21 .8M9.2 8.2l4.3-7.4 4.3 7.4"],
  estrela: [26, 26, "M13 1.2l3.5 8 8.5.8-6.4 5.7 1.9 8.5L13 19.8l-7.5 4.4 1.9-8.5L1 10l8.5-.8z"],
  coracao: [27, 24, "M13.5 23.2C7 17.6.8 13 .8 7.4.8 3.6 3.6.8 7 .8c2.8 0 5.2 1.7 6.5 4.3C14.8 2.5 17.2.8 20 .8c3.4 0 6.2 2.8 6.2 6.6 0 5.6-6.2 10.2-12.7 15.8Z"],
  lotus: [35, 26, "M17.5.8c4 4 5.8 8.4 5.8 12.6s-2 8.4-5.8 11.2c-3.8-2.8-5.8-7-5.8-11.2S13.5 4.8 17.5.8ZM12 10.2C10.2 8.5 7.8 7.2 5.2 6.6c-.6 7.8 3.5 15.3 12.3 18M23 10.2c1.8-1.7 4.2-3 6.8-3.6.6 7.8-3.5 15.3-12.3 18M6.1 13.9c-1.6-.5-3.4-.6-5.3-.4C3 20.7 8.6 25 17.5 24.6M28.9 13.9c1.6-.5 3.4-.6 5.3-.4C32 20.7 26.4 25 17.5 24.6"],
  infinito: [38, 18, "M19 9C15.5 4.2 12.7.9 8.9.9a8.1 8.1 0 0 0 0 16.2C12.7 17.1 15.5 13.8 19 9s6.3-8.1 10.1-8.1a8.1 8.1 0 0 1 0 16.2C25.3 17.1 22.5 13.8 19 9Z"],
  seta: [12, 8, "M.5 4h10.6M7.9.8 11.1 4 7.9 7.2"],
  menu: [22, 16, "M1 1h20M1 8h20M1 15h20"],
  fechar: [16, 16, "M1 1l14 14M15 1 1 15"],
} as const;

export type NomeIcone = keyof typeof D;

export function Icone({ nome, ...p }: { nome: NomeIcone } & SVGProps<SVGSVGElement>) {
  const [w, h, d] = D[nome];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} data-camada={`Ícone ${nome}`} className="ic" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round"
      style={{ "--w": w, "--h": h } as React.CSSProperties} {...p}>
      <path d={d} />
    </svg>
  );
}

/** Estrela de quatro pontas usada nos divisores. */
export const brilho = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x + r * 0.07} ${y - r * 0.07} ${x + r} ${y}Q${x + r * 0.07} ${y + r * 0.07} ${x} ${y + r}Q${x - r * 0.07} ${y + r * 0.07} ${x - r} ${y}Q${x - r * 0.07} ${y - r * 0.07} ${x} ${y - r}Z`;

export function Logo() {
  return (
    <>
      <svg className="lua" viewBox="47 21.5 38 40" aria-hidden="true" data-camada="Lua">
        <defs>
          <linearGradient id="ouroLua" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f3d0a6" /><stop offset="1" stopColor="#cf9767" />
          </linearGradient>
        </defs>
        <path fill="url(#ouroLua)" d="M64.5 21.7A19.7 19.7 0 1 0 85 48.7 17 17 0 0 1 64.5 21.7Z" />
        <path fill="#f3cfa4" d={brilho(80.2, 30, 4.6)} /><path fill="#f3cfa4" d={brilho(71.3, 40.8, 3)} />
      </svg>
      <span className="p ser nome">ELLA CANDELL</span>
      <span className="p san lema">TAROT • ESPIRITUALIDADE • AUTOCONHECIMENTO</span>
    </>
  );
}
