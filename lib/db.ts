import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export type NovoAgendamento = {
  carta: string; data: string; hora: string;
  nome: string; whatsapp: string; email: string; intencao: string;
};

const guarda = globalThis as unknown as { _db?: DatabaseSync };

/** Abre na primeira chamada (não durante o build). */
function db() {
  if (guarda._db) return guarda._db;
  const arquivo = process.env.BANCO ?? path.join(process.cwd(), "dados", "agenda.db");
  mkdirSync(path.dirname(arquivo), { recursive: true });
  const c = new DatabaseSync(arquivo);
  c.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS agendamentos (
      id INTEGER PRIMARY KEY,
      codigo TEXT NOT NULL UNIQUE,
      carta TEXT NOT NULL, data TEXT NOT NULL, hora TEXT NOT NULL,
      nome TEXT NOT NULL, whatsapp TEXT NOT NULL, email TEXT NOT NULL, intencao TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente','confirmado','cancelado')),
      aceite_em TEXT NOT NULL, criado_em TEXT NOT NULL
    );
    -- O próprio banco impede dois agendamentos ativos no mesmo horário.
    CREATE UNIQUE INDEX IF NOT EXISTS horario_unico
      ON agendamentos (data, hora) WHERE status <> 'cancelado';
  `);
  return (guarda._db = c);
}

export function ocupados(): Set<string> {
  const l = db().prepare("SELECT data || 'T' || hora AS h FROM agendamentos WHERE status <> 'cancelado'").all();
  return new Set(l.map((r) => String(r.h)));
}

export function ativosDoWhatsapp(whatsapp: string, hoje: string): number {
  const r = db()
    .prepare("SELECT count(*) AS n FROM agendamentos WHERE whatsapp = ? AND data >= ? AND status <> 'cancelado'")
    .get(whatsapp, hoje);
  return Number(r?.n ?? 0);
}

/** Grava e devolve o código; `null` se outra pessoa ficou com o horário primeiro. */
export function agendar(a: NovoAgendamento): string | null {
  const codigo = crypto.randomUUID().slice(0, 8).toUpperCase();
  const agora = new Date().toISOString();
  try {
    db()
      .prepare(`INSERT INTO agendamentos
        (codigo, carta, data, hora, nome, whatsapp, email, intencao, aceite_em, criado_em)
        VALUES (?,?,?,?,?,?,?,?,?,?)`)
      .run(codigo, a.carta, a.data, a.hora, a.nome, a.whatsapp, a.email, a.intencao, agora, agora);
    return codigo;
  } catch (e) {
    if (e instanceof Error && e.message.includes("agendamentos.data")) return null;
    throw e;
  }
}
