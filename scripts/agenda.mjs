// Uso: npm run agenda | npm run agenda -- confirmar CODIGO | npm run agenda -- cancelar CODIGO
import { existsSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const arquivo = process.env.BANCO ?? "dados/agenda.db";
if (!existsSync(arquivo)) { console.log("Nenhum agendamento ainda."); process.exit(0); }
const db = new DatabaseSync(arquivo);
const [acao, codigo] = process.argv.slice(2);
const novo = { confirmar: "confirmado", cancelar: "cancelado" }[acao];

if (novo && codigo) {
  const r = db.prepare("UPDATE agendamentos SET status = ? WHERE codigo = ? AND status <> 'cancelado'").run(novo, codigo.toUpperCase());
  console.log(r.changes ? `${codigo.toUpperCase()}: ${novo}.` : "Código não encontrado ou já cancelado.");
} else {
  console.table(db.prepare("SELECT codigo, status, data, hora, carta, nome, whatsapp, email, intencao FROM agendamentos ORDER BY data, hora").all());
}
