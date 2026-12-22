"use client";

import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import { CARTAS, type Carta } from "@/lib/conteudo";
import { Agendar } from "./Agendar";

const semMovimento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** As quatro cartas. A luz da vela (cursor, foco ou, no toque, um passeio automático) revela a frase. */
export function Mesa() {
  const mesa = useRef<HTMLDivElement>(null);
  const vela = useRef<HTMLSpanElement>(null);
  const origem = useRef<HTMLButtonElement | null>(null);
  const [escolhida, setEscolhida] = useState<{ carta: Carta; n: number } | null>(null);

  // Cursor: a chama segue o ponteiro com um leve atraso.
  useEffect(() => {
    const el = mesa.current!, v = vela.current!;
    if (!matchMedia("(hover: hover)").matches) return;
    const dur = semMovimento() ? 0 : 0.35;
    const x = gsap.quickTo(v, "x", { duration: dur, ease: "power3.out" });
    const y = gsap.quickTo(v, "y", { duration: dur, ease: "power3.out" });
    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x(e.clientX - r.left); y(e.clientY - r.top);
      el.querySelectorAll<HTMLElement>(".carta").forEach((c) => {
        const b = c.getBoundingClientRect();
        c.style.setProperty("--lx", `${e.clientX - b.left}px`);
        c.style.setProperty("--ly", `${e.clientY - b.top}px`);
      });
    };
    el.addEventListener("pointermove", mover);
    return () => el.removeEventListener("pointermove", mover);
  }, []);

  // Toque: sem cursor, a luz passeia sozinha de carta em carta enquanto a mesa está visível.
  useEffect(() => {
    if (matchMedia("(hover: hover)").matches || escolhida) return;
    const cartas = [...mesa.current!.querySelectorAll<HTMLElement>(".carta")];
    if (semMovimento()) { cartas.forEach((c) => c.classList.add("acesa")); return; }
    let i = 0, t: ReturnType<typeof setInterval> | undefined;
    const acender = () => { cartas.forEach((c, k) => c.classList.toggle("acesa", k === i)); i = (i + 1) % cartas.length; };
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting) { acender(); t = setInterval(acender, 3200); }
    }, { threshold: 0.3 });
    io.observe(mesa.current!);
    return () => { clearInterval(t); io.disconnect(); };
  }, [escolhida]);

  const escolher = (carta: Carta, n: number, b: HTMLButtonElement) => {
    origem.current = b;
    gsap.to(b, {
      rotationY: 90, y: -10, duration: semMovimento() ? 0 : 0.3, ease: "power2.in",
      onComplete: () => setEscolhida({ carta, n }),
    });
  };

  const fechar = useCallback(() => {
    setEscolhida(null);
    const b = origem.current;
    if (!b) return;
    gsap.to(b, { rotationY: 0, y: 0, duration: semMovimento() ? 0 : 0.6, ease: "power3.out", clearProps: "transform" });
    b.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <div className="mesa" ref={mesa} data-camada="Cartas">
        {CARTAS.map((c, i) => (
          <button key={c.id} type="button" className={`carta c${i + 1}`} data-camada={`Carta ${i + 1}`}
            aria-label={`${c.frase} Agendar leitura: ${c.tema}`} onClick={(e) => escolher(c, i + 1, e.currentTarget)}>
            <img src={`/arte/carta-${i + 1}.webp`} alt="" draggable={false} />
            <span className="frase" aria-hidden="true"><span>{c.frase}</span></span>
          </button>
        ))}
        <span className="vela" ref={vela} aria-hidden="true"><i /></span>
      </div>
      {escolhida && <Agendar carta={escolhida.carta} n={escolhida.n} fechar={fechar} />}
    </>
  );
}
