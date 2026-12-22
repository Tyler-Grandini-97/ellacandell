"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/conteudo";
import { Icone, Logo } from "./icones";

export function Cabecalho({ ativo }: { ativo?: string }) {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="cab" data-camada="Cabeçalho">
      <Link href="/" className="logo" aria-label="Ella Candell, início"><Logo /></Link>
      <nav id="menu" aria-label="Principal" className={aberto ? "aberto" : ""}
        onKeyDown={(e) => e.key === "Escape" && setAberto(false)}>
        {NAV.map((n, i) => (
          <Link key={n.href} href={n.href} onClick={() => setAberto(false)}
            className={`p san nav n${i}`} aria-current={ativo === n.href ? "page" : undefined}>
            {n.rotulo}
          </Link>
        ))}
      </nav>
      <div className="acoes">
        <Link href="/busca" aria-label="Buscar" className="i-busca"><Icone nome="busca" /></Link>
        <Link href="/conta" aria-label="Minha conta" className="i-conta"><Icone nome="conta" /></Link>
        <Link href="/carrinho" aria-label="Carrinho" className="i-carrinho"><Icone nome="carrinho" /></Link>
        <button type="button" className="i-menu" aria-expanded={aberto} aria-controls="menu"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto(!aberto)}>
          <Icone nome={aberto ? "fechar" : "menu"} />
        </button>
      </div>
    </header>
  );
}
