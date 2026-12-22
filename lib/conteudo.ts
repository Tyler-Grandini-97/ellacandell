// Todos os textos editáveis do site ficam aqui.

export const NAV = [
  { rotulo: "Início", href: "/" },
  { rotulo: "Tiragens", href: "/#agendamento" },
  { rotulo: "Cursos", href: "/cursos" },
  { rotulo: "Loja", href: "/loja" },
  { rotulo: "Sobre", href: "/sobre" },
  { rotulo: "Depoimentos", href: "/#depoimentos" },
  { rotulo: "FAQ", href: "/faq" },
];

/** Páginas citadas no menu do template, mas ainda sem conteúdo definido. */
export const PAGINAS: Record<string, string> = {
  cursos: "Cursos",
  loja: "Loja",
  sobre: "Sobre",
  faq: "Perguntas frequentes",
  busca: "Busca",
  conta: "Minha conta",
  carrinho: "Carrinho",
};

/** As frases reveladas pela luz da vela. O `id` é gravado no agendamento. */
export const CARTAS = [
  { id: "amor", tema: "Amor e vínculos", frase: "Meu coração pede clareza." },
  { id: "caminhos", tema: "Caminhos e decisões", frase: "Preciso escolher o próximo passo." },
  { id: "ansiedades", tema: "Ansiedades", frase: "Quero acalmar o que me inquieta." },
  { id: "espirito", tema: "Orientação espiritual", frase: "O que minha alma quer me dizer?" },
] as const;

export type Carta = (typeof CARTAS)[number];

export const DEPOIMENTO = { texto: "Recomendo demais! Amei a experiência!", autora: "Camilla R." };
