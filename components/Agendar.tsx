"use client";

import gsap from "gsap";
import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import type { Dia } from "@/lib/agenda";
import type { Carta } from "@/lib/conteudo";
import { Icone } from "./icones";

const fmt = (data: string, o: Intl.DateTimeFormatOptions) =>
  new Date(`${data}T12:00:00Z`).toLocaleDateString("pt-BR", { timeZone: "UTC", ...o }).replace(".", "");

type Erros = Record<string, string>;

export function Agendar({ carta, n, fechar }: { carta: Carta; n: number; fechar: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [etapa, setEtapa] = useState<"horario" | "dados" | "pronto">("horario");
  const [dias, setDias] = useState<Dia[] | null>(null);
  const [falha, setFalha] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [campos, setCampos] = useState({ nome: "", whatsapp: "", email: "", intencao: "", aceite: false });
  const [erros, setErros] = useState<Erros>({});
  const [enviando, setEnviando] = useState(false);
  const [codigo, setCodigo] = useState("");

  const carregar = useCallback(async () => {
    try {
      const r = await fetch("/api/horarios");
      if (!r.ok) throw 0;
      const j: { dias: Dia[] } = await r.json();
      setDias(j.dias);
      setData((d) => (j.dias.some((x) => x.data === d) ? d : (j.dias[0]?.data ?? "")));
    } catch {
      setFalha("Não foi possível carregar os horários. Feche e tente de novo.");
    }
  }, []);

  useEffect(() => {
    const d = dlg.current!;
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    void carregar();
    const ctx = gsap.context(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".dlg-carta", { rotationY: -90, duration: 0.6, ease: "power3.out" });
      gsap.from(".dlg-corpo", { opacity: 0, y: 14, duration: 0.5, delay: 0.15, ease: "power3.out" });
    }, d);
    return () => { ctx.revert(); document.documentElement.style.overflow = ""; };
  }, [carregar]);

  const livres = dias?.find((d) => d.data === data)?.livres ?? [];
  const quando = data && hora ? `${fmt(data, { weekday: "long", day: "numeric", month: "long" })}, às ${hora}` : "";

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setEnviando(true); setErros({}); setFalha("");
    try {
      const r = await fetch("/api/agendamentos", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ carta: carta.id, data, hora, ...campos }),
      });
      const j: { codigo?: string; mensagem?: string; erros?: Erros } = await r.json();
      if (r.status === 201 && j.codigo) { setCodigo(j.codigo); setEtapa("pronto"); return; }
      setFalha(j.mensagem ?? "Não foi possível agendar.");
      if (j.erros) setErros(j.erros);
      if (r.status === 409) { setHora(""); setEtapa("horario"); await carregar(); }
    } catch {
      setFalha("Sem conexão. Seus dados continuam aqui; tente de novo.");
    } finally {
      setEnviando(false);
    }
  }

  const campo = (k: "nome" | "whatsapp" | "email", rotulo: string, tipo: string, ac: string) => (
    <label className="campo">
      <span>{rotulo}</span>
      <input name={k} type={tipo} autoComplete={ac} required value={campos[k]} aria-invalid={!!erros[k]}
        aria-describedby={erros[k] ? `e-${k}` : undefined} onChange={(e) => setCampos({ ...campos, [k]: e.target.value })} />
      {erros[k] && <em id={`e-${k}`}>{erros[k]}</em>}
    </label>
  );

  return (
    <dialog ref={dlg} className="dlg" aria-labelledby="dlg-t" onClose={fechar}
      onClick={(e) => e.target === e.currentTarget && dlg.current?.close()}>
      <div className="dlg-caixa">
        <button type="button" className="dlg-x" aria-label="Fechar" onClick={() => dlg.current?.close()}><Icone nome="fechar" /></button>
        <div className="dlg-carta carta acesa" aria-hidden="true">
          <img src={`/arte/carta-${n}.webp`} alt="" />
          <span className="frase"><span>{carta.frase}</span></span>
        </div>
        <div className="dlg-corpo">
          <p className="dlg-tema">{carta.tema}</p>
          {etapa === "horario" && (
            <>
              <h2 id="dlg-t">Quando será sua leitura?</h2>
              {falha && <p className="aviso" role="alert">{falha}</p>}
              {!dias && !falha && <p className="nota" role="status">Buscando horários…</p>}
              {dias?.length === 0 && <p className="nota">Não há horários livres nas próximas semanas.</p>}
              {!!dias?.length && (
                <div className="quando">
                  <div className="dias" role="group" aria-label="Dia">
                    {dias.map((d) => (
                      <button key={d.data} type="button" aria-pressed={d.data === data}
                        aria-label={fmt(d.data, { weekday: "long", day: "numeric", month: "long" })}
                        onClick={() => { setData(d.data); setHora(""); }}>
                        <small>{fmt(d.data, { weekday: "short" })}</small><b>{d.data.slice(8)}</b><small>{fmt(d.data, { month: "short" })}</small>
                      </button>
                    ))}
                  </div>
                  <div className="horas" role="group" aria-label="Horário">
                    {livres.map((h) => (
                      <button key={h} type="button" aria-pressed={h === hora} onClick={() => setHora(h)}>{h}</button>
                    ))}
                  </div>
                </div>
              )}
              <p className="nota">Horário de Brasília</p>
              <button type="button" className="ouro" disabled={!hora} onClick={() => { setFalha(""); setEtapa("dados"); }}>Continuar</button>
            </>
          )}
          {etapa === "dados" && (
            <form onSubmit={enviar} noValidate>
              <h2 id="dlg-t">Seus dados</h2>
              <p className="nota">{quando}. <button type="button" className="link" onClick={() => setEtapa("horario")}>Trocar horário</button></p>
              {falha && <p className="aviso" role="alert">{falha}</p>}
              {campo("nome", "Nome", "text", "name")}
              <div className="dupla">
                {campo("whatsapp", "WhatsApp com DDD", "tel", "tel-national")}
                {campo("email", "E-mail", "email", "email")}
              </div>
              <label className="campo">
                <span>O que você quer perguntar? (opcional)</span>
                <textarea name="intencao" rows={2} maxLength={500} value={campos.intencao}
                  onChange={(e) => setCampos({ ...campos, intencao: e.target.value })} />
              </label>
              <label className="aceite">
                <input type="checkbox" checked={campos.aceite} aria-invalid={!!erros.aceite}
                  onChange={(e) => setCampos({ ...campos, aceite: e.target.checked })} />
                <span>Autorizo o uso destes dados somente para o agendamento da minha leitura (LGPD).{erros.aceite && <em>{erros.aceite}</em>}</span>
              </label>
              <button className="ouro" disabled={enviando}>{enviando ? "Agendando…" : "Agendar leitura"}</button>
            </form>
          )}
          {etapa === "pronto" && (
            <div role="status">
              <h2 id="dlg-t">Horário reservado</h2>
              <p className="pronto">{campos.nome}, sua leitura ficou para {quando}.</p>
              <p className="nota">Código <b>{codigo}</b>. A confirmação será feita pelo seu WhatsApp.</p>
              <button type="button" className="ouro" onClick={() => dlg.current?.close()}>Concluir</button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
