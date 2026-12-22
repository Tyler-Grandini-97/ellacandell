// Regras de atendimento. Ajuste aqui os dias e horários reais.
export const DIAS_ATENDIMENTO = [1, 2, 3, 4, 5, 6]; // 0 = domingo … 6 = sábado
export const HORAS = ["10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];
export const ANTECEDENCIA_HORAS = 3;
export const JANELA_DIAS = 21;
export const FUSO = "America/Sao_Paulo";

export type Dia = { data: string; livres: string[] };

/** "2026-12-22T19:05" no horário de Brasília, comparável como texto. */
function localISO(d: Date) {
  return d.toLocaleString("sv-SE", { timeZone: FUSO, hour12: false }).slice(0, 16).replace(" ", "T");
}

/** Dias da janela com ao menos um horário livre. `ocupados` contém "AAAA-MM-DDTHH:MM". */
export function diasLivres(agora: Date, ocupados: Set<string>): Dia[] {
  const limite = localISO(new Date(agora.getTime() + ANTECEDENCIA_HORAS * 3_600_000));
  const hoje = new Date(localISO(agora).slice(0, 10) + "T00:00Z");
  const dias: Dia[] = [];
  for (let i = 0; i < JANELA_DIAS; i++) {
    const d = new Date(hoje.getTime() + i * 86_400_000);
    if (!DIAS_ATENDIMENTO.includes(d.getUTCDay())) continue;
    const data = d.toISOString().slice(0, 10);
    const livres = HORAS.filter((h) => `${data}T${h}` >= limite && !ocupados.has(`${data}T${h}`));
    if (livres.length) dias.push({ data, livres });
  }
  return dias;
}
