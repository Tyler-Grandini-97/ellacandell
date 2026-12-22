import { Cabecalho } from "@/components/Cabecalho";
import { brilho, Icone, type NomeIcone } from "@/components/icones";
import { Mesa } from "@/components/Mesa";
import { DEPOIMENTO } from "@/lib/conteudo";

const SELOS: [NomeIcone, string, string?][] = [
  ["escudo", "100% Seguro"], ["cadeado", "Privacidade", "Garantida"], ["diamante", "Atendimento", "Especializado"],
];
const FAIXA: [NomeIcone, string, string][] = [
  ["estrela", "Mais de", "10 mil atendimentos"], ["coracao", "Conexão real", "com você"],
  ["lotus", "Orientação para", "todas as fases da vida"], ["infinito", "Uma jornada de", "autoconhecimento"],
];

export default function Home() {
  return (
    <div className="tpl">
      <picture className="fundo" data-camada="Arte de fundo">
        <source media="(min-width: 960px)" srcSet="/arte/fundo-1536.webp 1536w, /arte/fundo-2560.webp 2560w" sizes="min(100vw, 1600px)" />
        <img src="/arte/hero-celular.webp" alt="Ella Candell segurando três cartas de tarot sob uma lua crescente" fetchPriority="high" />
      </picture>
      <span className="clarao" aria-hidden="true" />
      <Linhas />
      <Cabecalho ativo="/" />
      <main>
        <section className="hero" data-camada="Hero">
          <h1>
            <span className="p ser h1a">Descubra o que </span>
            <span className="p ser h1b">o Tarot revela </span>
            <em className="p ser h1c">sobre sua jornada.</em>
          </h1>
          <p className="sub">
            <span className="p san p1">Tiragens para ansiedades, orientação espiritual </span>
            <span className="p san p2">e ferramentas para transformar sua vida.</span>
          </p>
          <a className="cta" href="#agendamento" data-camada="Botão Faça minha tiragem">
            <Icone nome="agenda" /><span className="p ser">Faça minha tiragem</span><Icone nome="seta" strokeWidth={1} />
          </a>
          <ul className="selos" data-camada="Selos">
            {SELOS.map(([ic, a, b], i) => (
              <li key={ic} className={`s${i}`}><Icone nome={ic} />
                <span className="p san l1">{a} </span>{b && <span className="p san l2">{b}</span>}
              </li>
            ))}
          </ul>
        </section>
        <section className="agenda" id="agendamento" aria-labelledby="t-agenda" data-camada="Agendamento">
          <p className="p san sobretitulo">AGENDAMENTO</p>
          <h2 id="t-agenda" className="p ser h2">Agende sua leitura</h2>
          <p className="p san convite">Aproxime a vela e escolha a frase que fala com você</p>
          <Mesa />
        </section>
        <ul className="faixa" data-camada="Faixa de destaques">
          {FAIXA.map(([ic, a, b], i) => (
            <li key={ic} className={`f${i}`}><Icone nome={ic} />
              <span className="p ser l1">{a} </span><span className="p ser l2">{b}</span>
            </li>
          ))}
        </ul>
        <figure className="depo" id="depoimentos" data-camada="Depoimento">
          <blockquote className="p ser">“{DEPOIMENTO.texto}”</blockquote>
          <figcaption className="p san">{DEPOIMENTO.autora}</figcaption>
        </figure>
      </main>
    </div>
  );
}

/** Filetes dourados do template, em coordenadas da arte (1024 × 1536). */
function Linhas() {
  const g = (id: string, x1: number, x2: number, s: [number, string, number?][], y2 = 0, y1 = 0) => (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} x2={x2} y1={y1} y2={y2}>
      {s.map(([o, c, a]) => <stop key={o} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}
    </linearGradient>
  );
  return (
    <svg className="linhas" viewBox="0 0 1024 1536" fill="none" aria-hidden="true" data-camada="Filetes dourados">
      <defs>
        {g("gE", 168, 372, [[0, "#c08a68", 0], [0.5, "#c08a68", 0.55], [1, "#f2c48f"]])}
        {g("gD", 652, 857, [[0, "#f2c48f"], [0.5, "#c08a68", 0.55], [1, "#c08a68", 0]])}
        {g("gF", 43, 981, [[0, "#b98a6c"], [0.38, "#a57c60"], [0.62, "#e6bd96"], [0.75, "#a57c60"], [1, "#c08a68"]])}
        {g("gQE", 60, 290, [[0, "#c08a68", 0], [0.5, "#c08a68", 0.7], [1, "#f2c48f"]])}
        {g("gQD", 735, 960, [[0, "#f2c48f"], [0.5, "#c08a68", 0.7], [1, "#c08a68", 0]])}
        {g("gA", 290, 735, [[0, "#c08a68", 0.25], [0.15, "#c08a68", 0.8], [0.5, "#dca876"], [0.85, "#c08a68", 0.8], [1, "#c08a68", 0.25]])}
        <radialGradient id="gB"><stop stopColor="#f2b47c" stopOpacity=".36" /><stop offset="1" stopColor="#f2b47c" stopOpacity="0" /></radialGradient>
        <linearGradient id="gR"><stop stopColor="#ffdcb0" stopOpacity="0" /><stop offset=".5" stopColor="#ffdcb0" /><stop offset="1" stopColor="#ffdcb0" stopOpacity="0" /></linearGradient>
        {g("gV", 0, 0, [[0, "#c9a27c", 0], [0.5, "#c9a27c", 0.55], [1, "#c9a27c", 0]], 540, 470)}
        {g("gW", 0, 0, [[0, "#c9a27c", 0.15], [0.5, "#c9a27c", 0.6], [1, "#c9a27c", 0.15]], 1323, 1260)}
      </defs>
      <rect x="168" y="681" width="204" height="1" fill="url(#gE)" /><rect x="652" y="681" width="205" height="1" fill="url(#gD)" />
      <rect x="182" y="470" width=".8" height="70" fill="url(#gV)" /><rect x="297.5" y="470" width=".8" height="70" fill="url(#gV)" />
      <rect x="43.5" y="1228.5" width="937" height="125" rx="31" stroke="url(#gF)" />
      {[276.5, 511, 748.5].map((x) => <rect key={x} x={x} y="1260" width=".8" height="63" fill="url(#gW)" />)}
      <rect x="60" y="1448.7" width="229" height="1" fill="url(#gQE)" /><rect x="735" y="1448.7" width="225" height="1" fill="url(#gQD)" />
      <path d="M291 1443C297 1424 314 1410 346 1409C398 1405.5 626 1405.5 678 1409C710 1410 727 1424 733 1443" stroke="url(#gA)" />
      {[[392, 1228], [635, 1228], [860, 1228], [205, 1353], [470, 1353]].map(([x, y]) => <rect key={x} x={x - 45} y={y} width="90" height="1" fill="url(#gR)" />)}
      {[[375.5, 681.5], [648.5, 681.5], [289.5, 1449], [734.5, 1449]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" fill="url(#gB)" />)}
      <g fill="#ffe0bb">
        <path d={brilho(375.5, 681.5, 8.2)} /><path d={brilho(648.5, 681.5, 8.2)} />
        <path d={brilho(289.5, 1449, 8.2)} /><path d={brilho(734.5, 1449, 8.2)} />
      </g>
    </svg>
  );
}
