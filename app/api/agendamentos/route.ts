import { diasLivres } from "@/lib/agenda";
import { CARTAS } from "@/lib/conteudo";
import { agendar, ativosDoWhatsapp, ocupados } from "@/lib/db";

const MAX_ATIVOS = 2;

export async function POST(req: Request) {
  let corpo: Record<string, unknown>;
  try {
    const j: unknown = await req.json();
    if (!j || typeof j !== "object") throw 0;
    corpo = j as Record<string, unknown>;
  } catch {
    return Response.json({ mensagem: "Pedido inválido." }, { status: 400 });
  }
  const txt = (k: string, max: number) => (typeof corpo[k] === "string" ? (corpo[k] as string).trim().slice(0, max) : "");

  const a = {
    carta: txt("carta", 20), data: txt("data", 10), hora: txt("hora", 5),
    nome: txt("nome", 80), whatsapp: txt("whatsapp", 30).replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, ""),
    email: txt("email", 120).toLowerCase(), intencao: txt("intencao", 500),
  };

  const erros: Record<string, string> = {};
  if (a.nome.length < 2) erros.nome = "Escreva seu nome.";
  if (!/^[1-9]\d(9\d{8}|[2-5]\d{7})$/.test(a.whatsapp)) erros.whatsapp = "Informe o DDD e o número.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email)) erros.email = "Confira o e-mail.";
  if (corpo.aceite !== true) erros.aceite = "Precisamos do seu aceite para agendar.";
  if (!CARTAS.some((c) => c.id === a.carta)) erros.carta = "Escolha uma carta.";
  if (Object.keys(erros).length) return Response.json({ mensagem: "Confira os campos.", erros }, { status: 422 });

  const tomado = () => Response.json({ mensagem: "Esse horário acabou de ser reservado. Escolha outro." }, { status: 409 });
  const dias = diasLivres(new Date(), ocupados());
  if (!dias.some((d) => d.data === a.data && d.livres.includes(a.hora))) return tomado();

  const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
  if (ativosDoWhatsapp(a.whatsapp, hoje) >= MAX_ATIVOS)
    return Response.json({ mensagem: `Este WhatsApp já tem ${MAX_ATIVOS} leituras agendadas.` }, { status: 429 });

  const codigo = agendar(a);
  return codigo ? Response.json({ codigo }, { status: 201 }) : tomado();
}
