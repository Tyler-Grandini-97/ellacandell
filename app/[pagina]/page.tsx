import type { Metadata } from "next";
import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { PAGINAS } from "@/lib/conteudo";

type Props = { params: Promise<{ pagina: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGINAS).map((pagina) => ({ pagina }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: PAGINAS[(await params).pagina], robots: { index: false } };
}

/** Provisória: troque por uma página própria (app/cursos/page.tsx, por exemplo) quando houver conteúdo. */
export default async function Pagina({ params }: Props) {
  const { pagina } = await params;
  return (
    <div className="tpl interna">
      <Cabecalho ativo={`/${pagina}`} />
      <main>
        <h1>{PAGINAS[pagina]}</h1>
        <p>Esta página está sendo preparada.</p>
        <Link className="ouro" href="/#agendamento">Agendar uma leitura</Link>
      </main>
    </div>
  );
}
